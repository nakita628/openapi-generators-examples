import { Hono } from 'hono'
import {
  addonHandler,
  hookEventsHandler,
  pullrequestsHandler,
  repositoriesHandler,
  snippetsHandler,
  teamsHandler,
  userHandler,
  usersHandler,
  workspacesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', addonHandler)
  .route('/', hookEventsHandler)
  .route('/', pullrequestsHandler)
  .route('/', repositoriesHandler)
  .route('/', snippetsHandler)
  .route('/', teamsHandler)
  .route('/', userHandler)
  .route('/', usersHandler)
  .route('/', workspacesHandler)

export default app
