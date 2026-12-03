import { Hono } from 'hono'
import {
  disableUserHandler,
  enableUserHandler,
  loginHandler,
  registerHandler,
  serverSummariesHandler,
  serversHandler,
  usernameAvailableHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', disableUserHandler)
  .route('/', enableUserHandler)
  .route('/', loginHandler)
  .route('/', registerHandler)
  .route('/', serverSummariesHandler)
  .route('/', serversHandler)
  .route('/', usernameAvailableHandler)

export default app
