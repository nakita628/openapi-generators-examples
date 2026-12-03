import { Hono } from 'hono'
import {
  adminHandler,
  authorizeHandler,
  callbackHandler,
  factorsHandler,
  healthHandler,
  inviteHandler,
  logoutHandler,
  magiclinkHandler,
  oauthHandler,
  otpHandler,
  reauthenticateHandler,
  recoverHandler,
  resendHandler,
  samlHandler,
  settingsHandler,
  signupHandler,
  ssoHandler,
  tokenHandler,
  userHandler,
  verifyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', authorizeHandler)
  .route('/', callbackHandler)
  .route('/', factorsHandler)
  .route('/', healthHandler)
  .route('/', inviteHandler)
  .route('/', logoutHandler)
  .route('/', magiclinkHandler)
  .route('/', oauthHandler)
  .route('/', otpHandler)
  .route('/', reauthenticateHandler)
  .route('/', recoverHandler)
  .route('/', resendHandler)
  .route('/', samlHandler)
  .route('/', settingsHandler)
  .route('/', signupHandler)
  .route('/', ssoHandler)
  .route('/', tokenHandler)
  .route('/', userHandler)
  .route('/', verifyHandler)

export default app
