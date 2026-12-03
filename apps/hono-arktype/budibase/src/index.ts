import { Hono } from 'hono'
import {
  applicationsHandler,
  metricsHandler,
  queriesHandler,
  rolesHandler,
  tablesHandler,
  usersHandler,
  viewsHandler,
  workspacesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', applicationsHandler)
  .route('/', metricsHandler)
  .route('/', queriesHandler)
  .route('/', rolesHandler)
  .route('/', tablesHandler)
  .route('/', usersHandler)
  .route('/', viewsHandler)
  .route('/', workspacesHandler)

export default app
