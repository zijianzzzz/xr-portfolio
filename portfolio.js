const projects = {
  mp1: {
    repo: "zijianzzzz/cs417_f26_mp1b_group8",
    premise: "Our team built a VR escape room where players break three seals, explore a haunted manor and combine two rituals to open the final gate.",
    work: "I built the first room’s grabbable relics, matching locks and progress board. One clue only appears when you look from the left. I connected the rooms and paired my bat-catching mechanic with my teammate’s lever sequence in the finale.",
    skills: "XR interaction, puzzle design, shaders, Unity scene integration",
    shots: [
      ["ritual", "Caught bats power the final levers.", "Two bats flank the Blood Moon Seal instructions above a pair of levers and charge counters."],
      ["vial", "Three catches release the Blood Vial.", "The bat counter reads three and the red vial appears opposite the chalice."],
      ["inscription", "A side view reveals the hidden sequence.", "Viewed from the left, the clue board reveals the order of three symbols."],
      ["seals", "The board tracks all three opened seals.", "The status board confirms that all three relics are in place, with the coffin open below."]
    ]
  },
  mp2: {
    repo: "WW-CSC/CS-417-Group4-MP2",
    premise: "Our four-person team connected crop farming, livestock, mining and hunting in a shared VR world. Players can grow carrots in one field and turn them into feed at the ranch.",
    work: "I built the ranch simulation. Food and water affect how quickly cows, chickens and sheep produce milk, eggs and wool. I added recipe unlocks tied to what players collect, then made building mistakes easier to fix by showing which foundation each shelter needs.",
    skills: "C# simulation, resource balancing, 3D interfaces, prefab integration",
    shots: [
      ["cow", "A first-visit hint introduces animal care.", "A prompt above a cow explains how to open its care panel."],
      ["egg", "The floating egg signals a ready harvest.", "A collectible egg icon hovers above the chicken between two tracked controllers."],
      ["workshop", "The workshop turns milk and eggs into food.", "A workshop panel lists recipes, resource counts and physical care items."],
      ["buildings", "Housing and troughs snap onto a grid.", "A barn, coop, sheep shelter and both troughs sit on the completed building grid."]
    ]
  },
  op: {
    repo: "Brunstud/FarmSide",
    premise: "Our team built a VR farm where a day of chores with Kuri turns into an escape puzzle after dark. Why is she so keen for you to stay?",
    work: "I built the outdoor farm and escape route. I put tools on a wrist menu, darkened wet soil and added a hint if players watered a bed twice. I also buried a note in a garden bed. Tilting it reveals a clue about Kuri.",
    skills: "VR tool design, crop simulation, shader programming, player feedback",
    shots: [
      ["garden", "Kuri beside my outdoor tool and seed station.", "Kuri stands near a row of seed packets, a hoe and a watering can outside the farmhouse."],
      ["watering", "Watering changes the color of the soil.", "A first-person view of the watering can over a planted bed in the farm prototype."],
      ["note", "Tilting the buried note reveals its message.", "The player holds an angled note over the seedlings to reveal a clue about Kuri."],
      ["key", "The key unlocks the front gate.", "The player holds a gold key next to the lock at the edge of the outdoor farm."]
    ]
  }
};

const find = selector => document.querySelector(selector);
const index = find("#home");
const detail = find("#case");
const viewer = find("#viewer");
const about = find("#about");
const thumbs = find("#thumbs");
const pageTitle = document.title;
const order = Object.keys(projects);
let active;
let slide = 0;

function showShot(number) {
  const shots = projects[active].shots;
  slide = (number + shots.length) % shots.length;
  const [file, caption, description] = shots[slide];
  for (const image of [find("#shot"), find("#viewer img")]) {
    image.src = "assets/" + file + ".webp";
    image.alt = description;
  }
  find("#caption").textContent = find("#full-caption").textContent = caption;
  document.querySelectorAll(".count").forEach(label => {
    label.textContent = [slide + 1, shots.length].map(n => String(n).padStart(2, "0")).join(" / ");
  });
  Array.from(thumbs.children).forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === slide));
  });
}

function showProject(id) {
  const data = projects[id];
  const entry = find('a[href="#' + id + '"]');
  const title = entry.querySelector("h3").textContent.trim();
  document.title = title + " | Zijian Zhong";
  find("#next-project").href = "#" + order[(order.indexOf(id) + 1) % order.length];
  find("article .meta").textContent = entry.querySelector(".meta").textContent;
  find("article h1").textContent = title;
  find("#premise").textContent = data.premise;
  find("#work").textContent = data.work;
  find("#skills span").textContent = data.skills;
  find("article .action").href = entry.nextElementSibling.href;
  find(".repo").href = "https://github.com/" + data.repo;
  thumbs.replaceChildren();
  data.shots.forEach(([file, caption], i) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", "Show screenshot " + (i + 1) + ". " + caption);
    const image = new Image();
    image.alt = "";
    image.src = "assets/" + file + ".webp";
    button.append(image);
    button.addEventListener("click", () => showShot(i));
    thumbs.append(button);
  });
  showShot(0);
  window.scrollTo(0, 0);
  find("article h1").focus({preventScroll: true});
}

function route() {
  viewer.close();
  about.close();
  const hash = location.hash.slice(1);
  const previous = active;
  active = order.includes(hash) ? hash : null;
  index.hidden = Boolean(active);
  detail.hidden = !active;
  if (active) {
    showProject(active);
  } else {
    document.title = pageTitle;
    if (hash === "projects") {
      const link = previous && find('a[href="#' + previous + '"]');
      (link || find("#project-title")).focus({preventScroll: true});
      (link || find("#projects")).scrollIntoView({block: link ? "center" : "start"});
    } else if (previous) {
      find(".brand").focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
  }
}

find("#about-button").addEventListener("click", () => about.showModal());
find(".frame").addEventListener("click", () => viewer.showModal());
for (const dialog of [viewer, about]) {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}
document.querySelectorAll("[data-step]").forEach(button => {
  button.addEventListener("click", () => showShot(slide + Number(button.dataset.step)));
});
document.addEventListener("keydown", event => {
  if (!active || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showShot(slide + (event.key === "ArrowLeft" ? -1 : 1));
  }
  if (event.key === "Escape" && !viewer.open) location.hash = "projects";
});
window.addEventListener("hashchange", route);
route();
