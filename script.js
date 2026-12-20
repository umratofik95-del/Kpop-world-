
const video = document.getElementById("main-video");

const cards = document.querySelectorAll(".group-card[data-video]");

cards.forEach(card => {
  card.addEventListener("click", () => {

    const videoFile = card.dataset.video;

    video.src = videoFile;

    video.load();

    video.play();

  });
});

