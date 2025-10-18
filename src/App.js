/** @format */

import { useState } from "react";
import "./App.css";
import ex1 from "../src/assets/images/ex1.png";
import ex2 from "../src/assets/images/ex2.png";
import ex3 from "../src/assets/images/ex3.jpg";

function App() {
	const [myChoice, setMyChoice] = useState(null);
	const [computerChoice, setComputerChoice] = useState(null);
	const [result, setResult] = useState("");
	const [score, setScore] = useState({ myChoice: 0, compChoice: 0 });

	const choices = ["քար", "թուղթ", "մկրատ"];
	const images = [ex2, ex1, ex3];

	function play(choice) {
		setMyChoice(choice);

		const compChoice = choices[Math.floor(Math.random() * choices.length)];
		setComputerChoice(compChoice);

		const outcome = getWinner(choice, compChoice);

		if (outcome === "win") {
			setResult("Դու հաղթեցիր!");
			setScore((s) => ({ ...s, myChoice: s.myChoice + 1 }));
		} else if (outcome === "lose") {
			setResult("Դու պարտվեցիր");
			setScore((s) => ({ ...s, compChoice: s.compChoice + 1 }));
		} else setResult("Ոչ ոքի");
	}

	function getWinner(myChoice, compChoice) {
		if (myChoice === compChoice) return "nichya";
		if (
			(myChoice === "քար" && compChoice === "մկրատ") ||
			(myChoice === "թուղթ" && compChoice === "քար") ||
			(myChoice === "մկրատ" && compChoice === "թուղթ")
		) {
			return "win";
		}
		return "lose";
	}

	return (
		<div className="rps-container">
			<h1>Չինգաչունգ</h1>
			<span>Ընտրիր 3-ից մեկը՝</span>

			<div className="rps-buttons">
				{choices.map((e, index) => (
					<button
						key={index}
						className={`rps-choice-btn ${myChoice === e ? "clicked" : ""}`}
						onClick={() => play(e)}>
						<img src={images[index]} alt={e} />
					</button>
				))}
			</div>

			{myChoice && (
				<div className="rps-results">
					<p>
						Քո ընտրությունը: <strong>{myChoice}</strong>
					</p>
					<p>
						Համակարգչի ընտրությունը: <strong>{computerChoice}</strong>
					</p>
					<p className="rps-result-text">
						Արդյունքը՝ <strong>{result}</strong>
					</p>
				</div>
			)}
			<div className="rps-scoreboard">
				<div className="rps-scores">
					<div>
						You: <span>{score.myChoice}</span>
					</div>
					<div>
						Computer: <span>{score.compChoice}</span>
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;
