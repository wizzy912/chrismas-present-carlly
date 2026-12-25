const firstSlide = document.querySelector("#firstSlide");
const secondSlide = document.querySelector("#secondSlide");
const okayButton = document.querySelector("#okayButton");
const notOkayButton = document.querySelector("#notOkayButton");
const floaties = document.querySelector("#floaties");

okayButton.addEventListener("click", () => {
  firstSlide.classList.add("hidden");
  secondSlide.classList.remove("hidden");
  startFloatingDecorations();
});

function moveNotOkayButton() {
  const padding = 12;
  const maxX = Math.max(padding, window.innerWidth - notOkayButton.offsetWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - notOkayButton.offsetHeight - padding);

  notOkayButton.style.position = "fixed";
  notOkayButton.style.left = `${padding + Math.random() * (maxX - padding)}px`;
  notOkayButton.style.top = `${padding + Math.random() * (maxY - padding)}px`;
}

notOkayButton.addEventListener("pointerenter", moveNotOkayButton);

notOkayButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  moveNotOkayButton();
});

function startFloatingDecorations() {
  const decorations = ["❤️", "💖", "🎄", "❤️", "🎄", "💕"];

  for (let i = 0; i < 24; i++) {
    const floater = document.createElement("span");
    floater.className = "floater";
    floater.textContent = decorations[Math.floor(Math.random() * decorations.length)];
    floater.style.setProperty("--x", `${Math.random() * 100}vw`);
    floater.style.setProperty("--size", `${20 + Math.random() * 24}px`);
    floater.style.setProperty("--duration", `${5 + Math.random() * 5}s`);
    floater.style.setProperty("--delay", `${Math.random() * 5}s`);

    floaties.appendChild(floater);
    floater.addEventListener("animationend", () => floater.remove());
  }
}