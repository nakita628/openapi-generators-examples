import { Hono } from 'hono'
import {
  rootHandler,
  authorizationsHandler,
  bucketsHandler,
  checksHandler,
  dashboardsHandler,
  dbrpsHandler,
  deleteHandler,
  flagsHandler,
  labelsHandler,
  meHandler,
  notificationEndpointsHandler,
  notificationRulesHandler,
  orgsHandler,
  pingHandler,
  queryHandler,
  resourcesHandler,
  setupHandler,
  signinHandler,
  signoutHandler,
  stacksHandler,
  tasksHandler,
  telegrafHandler,
  telegrafsHandler,
  templatesHandler,
  usersHandler,
  variablesHandler,
  writeHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', authorizationsHandler)
  .route('/', bucketsHandler)
  .route('/', checksHandler)
  .route('/', dashboardsHandler)
  .route('/', dbrpsHandler)
  .route('/', deleteHandler)
  .route('/', flagsHandler)
  .route('/', labelsHandler)
  .route('/', meHandler)
  .route('/', notificationEndpointsHandler)
  .route('/', notificationRulesHandler)
  .route('/', orgsHandler)
  .route('/', pingHandler)
  .route('/', queryHandler)
  .route('/', resourcesHandler)
  .route('/', setupHandler)
  .route('/', signinHandler)
  .route('/', signoutHandler)
  .route('/', stacksHandler)
  .route('/', tasksHandler)
  .route('/', telegrafHandler)
  .route('/', telegrafsHandler)
  .route('/', templatesHandler)
  .route('/', usersHandler)
  .route('/', variablesHandler)
  .route('/', writeHandler)

export default app
