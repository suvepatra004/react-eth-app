import "./App.css";
import LockArtifact from "./artifacts/contracts/Lock.sol/Lock.json";

function App() {
  console.log(LockArtifact.abi);
  return (
    <div className="App">
      <header className="App-header"></header>
    </div>
  );
}

export default App;
