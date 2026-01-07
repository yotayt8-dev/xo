const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

const winConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];




cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (!gameActive || cell.textContent !== "") return;

    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase()); 

    if (checkWinner(currentPlayer)) return;
    if (isDraw()) return;


    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `دور اللاعب ${currentPlayer}`;
  });
});

function checkWinner(player) {
  for (let condition of winConditions) {
    const [a, b, c] = condition;

    if (
      cells[a].textContent === player &&
      cells[b].textContent === player &&
      cells[c].textContent === player
    ) {
      cells[a].classList.add("win");
      cells[b].classList.add("win");
      cells[c].classList.add("win");

      statusText.textContent = `🎉 اللاعب ${player} ربح!`;
      gameActive = false;


      if (player === "X") {
        scoreX++;
        scoreXEl.textContent = ` ${scoreX}`;
      } else {
        scoreO++;
        scoreOEl.textContent = ` ${scoreO}`;
      }

      setTimeout(restartGame, 2000);
      return true;
    }
  }
  return false;
}



function isDraw() {
  let draw = true;
  cells.forEach(cell => {
    if (cell.textContent === "") draw = false;
  });

  if (draw) {
    statusText.textContent = "تعادل";
    gameActive = false;
    setTimeout(restartGame, 2000);
    return true;
  }
  return false;
}


function restartGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win");
  });
  currentPlayer = "X";
  gameActive = true;
 
}

const scoreXEl = document.getElementById("scoreX");
const scoreOEl = document.getElementById("scoreO");

let scoreX = 0;
let scoreO = 0;
