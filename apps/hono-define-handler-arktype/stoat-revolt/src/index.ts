import { Hono } from 'hono'
import {
  rootHandler,
  authHandler,
  botsHandler,
  channelsHandler,
  customHandler,
  invitesHandler,
  onboardHandler,
  policyHandler,
  pushHandler,
  safetyHandler,
  serversHandler,
  syncHandler,
  usersHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', authHandler)
  .route('/', botsHandler)
  .route('/', channelsHandler)
  .route('/', customHandler)
  .route('/', invitesHandler)
  .route('/', onboardHandler)
  .route('/', policyHandler)
  .route('/', pushHandler)
  .route('/', safetyHandler)
  .route('/', serversHandler)
  .route('/', syncHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)

export default app
