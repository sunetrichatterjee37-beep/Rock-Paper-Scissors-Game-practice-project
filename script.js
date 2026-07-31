let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");

const userScoreDisplay = document.getElementById("user-score");
const computerScoreDisplay = document.getElementById("computer-score");

const userChoiceDisplay = document.getElementById("user-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");

const message = document.getElementById("message");

const computerChoices = ["rock", "paper", "scissors"];

choices.forEach((choice)=>{

    choice.addEventListener("click",()=>{

        const userChoice = choice.dataset.choice;

        const randomIndex = Math.floor(Math.random()*3);

        const computerChoice = computerChoices[randomIndex];

        userChoiceDisplay.innerText = userChoice;
        computerChoiceDisplay.innerText = computerChoice;

        if(userChoice===computerChoice){

            message.innerText="It's a Draw!";
            message.style.background="orange";

        }

        else if(

            (userChoice==="rock" && computerChoice==="scissors") ||

            (userChoice==="paper" && computerChoice==="rock") ||

            (userChoice==="scissors" && computerChoice==="paper")

        ){

            userScore++;

            userScoreDisplay.innerText=userScore;

            message.innerText="youuuu Win!";
            message.style.background="green";

        }

        else{

            computerScore++;

            computerScoreDisplay.innerText=computerScore;

            message.innerText="Computer jeet gaya badtamiz!";
            message.style.background="red";

        }

    });

});