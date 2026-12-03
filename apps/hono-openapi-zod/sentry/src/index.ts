import { Hono } from 'hono'
import {
  rootHandler,
  organizationsHandler,
  projectsHandler,
  seerHandler,
  sentryAppInstallationsHandler,
  sentryAppsHandler,
  teamsHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', organizationsHandler)
  .route('/', projectsHandler)
  .route('/', seerHandler)
  .route('/', sentryAppInstallationsHandler)
  .route('/', sentryAppsHandler)
  .route('/', teamsHandler)
  .route('/', usersHandler)

export default app
