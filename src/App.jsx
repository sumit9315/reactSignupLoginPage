import { useState } from 'react';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  return(
    <div>
      {/* {currentPage === 'login' ? <Login/> : <Signup/>} */}
      {currentPage === 'login'
        ? <Login setCurrentPage={setCurrentPage} />
        : <Signup setCurrentPage={setCurrentPage} />}
    </div>
  );
}
function Login({ setCurrentPage }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  // const [currentPage, setCurrentPage] = useState('login');

  const handleSubmit = (e) =>{
    e.preventDefault();
    alert(`Logged in as ${username} with password ${password}`);
  };

  return (
    <div>
      Login
      {/* <form onSubmit={handleSubmit} method="post"> */}
      <form onSubmit={handleSubmit}>
        <div>
            <label>Username : <input type="text" name="username" value={username} onChange={(e) => { setUsername(e.target.value); console.log('Username:', e.target.value); }} /></label>
        </div>
        <div> 
          <label>Password: <input type="password" name="password" value={password} onChange={(e) => { setPassword(e.target.value); console.log('Current Password:', e.target.value) }} /> </label> 
        </div>
        <div>
          <button type="submit">Login</button>
        </div>
      </form>
      {/* <p>Current Username: {username}</p> */}
      {/* <p>Current password: {password}</p> */}
      <p><button onClick={() => setCurrentPage('signup')}>Don't have an account? Sign up here.</button></p>
    </div>
  );
}

function Signup() {
const [signupUsername, setSignupUsername] =useState('');
const [signupPassword, setSignupPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');
const [signupFirstName, setSignupFirstName] = useState('');
const [signupLastName, setSignupLastName] = useState(''); 
const [dateOfBirth, setDateOfBirth] = useState('');
const [email, setEmail] = useState('');
const [phoneNumber, setPhoneNumber] = useState('');
const [address, setAddress] = useState('');

const handleSignupSubmit = (e) => {
  e.preventDefault();
}
  return (
    <div>
      Signup
      <form onSubmit={handleSignupSubmit}>
        <label> Username: <input type="text" name="SignupUsername" value={signupUsername} onChange={(e) => setSignupUsername(e.target.value)} /></label>
        <br />
        <label> Password: <input type="password" name="SignupPassword" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} /></label>
        <br />
        <label> Confirm Password: <input type="password" name="ConfirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /></label>
        <br />
        <label> First Name: <input type="text" name="SignupFirstName" value={signupFirstName} onChange={(e) => setSignupFirstName(e.target.value)} /></label>
        <br />
        <label> Last Name: <input type="text" name="SignupLastName" value={signupLastName} onChange={(e) => setSignupLastName(e.target.value)} /></label>
        <br />
        <label> Date of Birth: <input type="date" name="DateOfBirth" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} /></label>
        <br />
        <label> Email: <input type="email" name="Email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <br />
        <label> Phone Number: <input type="tel" name="PhoneNumber" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} /></label>
        <br />
        <label> Address: <input type="text" name="Address" value={address} onChange={(e) => setAddress(e.target.value)} /></label>
        <br />
        <button type="submit">Signup</button>
      </form>
    </div>

  )
}

export default App;
// export default Signup;
// export default Login; 