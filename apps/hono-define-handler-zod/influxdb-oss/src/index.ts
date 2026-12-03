import { Hono } from 'hono'
import {
  rootHandler,
  authorizationsHandler,
  backupHandler,
  bucketsHandler,
  checksHandler,
  configHandler,
  dashboardsHandler,
  dbrpsHandler,
  debugHandler,
  deleteHandler,
  flagsHandler,
  healthHandler,
  labelsHandler,
  meHandler,
  metricsHandler,
  notificationEndpointsHandler,
  notificationRulesHandler,
  orgsHandler,
  pingHandler,
  queryHandler,
  readyHandler,
  remotesHandler,
  replicationsHandler,
  resourcesHandler,
  restoreHandler,
  scrapersHandler,
  setupHandler,
  signinHandler,
  signoutHandler,
  sourcesHandler,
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
  .route('/', backupHandler)
  .route('/', bucketsHandler)
  .route('/', checksHandler)
  .route('/', configHandler)
  .route('/', dashboardsHandler)
  .route('/', dbrpsHandler)
  .route('/', debugHandler)
  .route('/', deleteHandler)
  .route('/', flagsHandler)
  .route('/', healthHandler)
  .route('/', labelsHandler)
  .route('/', meHandler)
  .route('/', metricsHandler)
  .route('/', notificationEndpointsHandler)
  .route('/', notificationRulesHandler)
  .route('/', orgsHandler)
  .route('/', pingHandler)
  .route('/', queryHandler)
  .route('/', readyHandler)
  .route('/', remotesHandler)
  .route('/', replicationsHandler)
  .route('/', resourcesHandler)
  .route('/', restoreHandler)
  .route('/', scrapersHandler)
  .route('/', setupHandler)
  .route('/', signinHandler)
  .route('/', signoutHandler)
  .route('/', sourcesHandler)
  .route('/', stacksHandler)
  .route('/', tasksHandler)
  .route('/', telegrafHandler)
  .route('/', telegrafsHandler)
  .route('/', templatesHandler)
  .route('/', usersHandler)
  .route('/', variablesHandler)
  .route('/', writeHandler)

export default app
