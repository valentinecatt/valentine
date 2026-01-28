const messages = [
  "Are you sure?",
  "Really sure??",
  "Pookie please...",
  "Just think about it!",
  "If you say no, I will be really sad...",
  "I will be very sad...",
  "Nooooo 😭",
];

let messageIndex = 0;

// Lưu size ban đầu để tính tăng dần đẹp
let yesFont = 20;           // khớp CSS
let yesPadY = 12;
let yesPadX = 24;

document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");

  const questionPage = document.getElementById("questionPage");
  const yesPage = document.getElementById("yesPage");
  const catImg = document.getElementById("catImg");

  // YES -> sang trang yes + gif yes
  yesBtn.addEventListener("click", () => {
    questionPage.classList.add("hidden");
    yesPage.classList.remove("hidden");
  });

  // NO -> đổi câu + phóng to YES + đổi gif no
  noBtn.addEventListener("click", () => {
    // đổi gif sang cat_no.gif khi bắt đầu bấm No
    catImg.src = "cat_no.gif";

    // Nếu còn message thì đổi text
    if (messageIndex < messages.length) {
      noBtn.textContent = messages[messageIndex];
      messageIndex++;

      // Tăng size YES (tăng font + padding) -> flex sẽ tự đẩy NO sang phải, không đè
      yesFont = Math.round(yesFont * 1.35);
      yesPadY = Math.round(yesPadY * 1.18);
      yesPadX = Math.round(yesPadX * 1.18);

      yesBtn.style.fontSize = `${yesFont}px`;
      yesBtn.style.padding = `${yesPadY}px ${yesPadX}px`;

      // Khi đã hết câu -> ẩn No và cho Yes tràn màn hình kiểu video
      if (messageIndex === messages.length) {
        noBtn.style.display = "none";

        // Phóng to mạnh để "tràn"
        yesBtn.style.fontSize = "220px";
        yesBtn.style.padding = "80px 140px";
      }
    }
  });
});
