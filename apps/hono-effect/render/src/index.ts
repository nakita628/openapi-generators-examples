import { Hono } from 'hono'
import {
  blueprintsHandler,
  buildSourcesHandler,
  cronJobsHandler,
  dedicatedIpsHandler,
  disksHandler,
  envGroupsHandler,
  environmentsHandler,
  eventsHandler,
  flowRunsHandler,
  flowsHandler,
  keyValueHandler,
  logsHandler,
  maintenanceHandler,
  metricsHandler,
  metricsStreamHandler,
  notificationSettingsHandler,
  organizationsHandler,
  ownersHandler,
  postgresHandler,
  projectsHandler,
  redisHandler,
  registrycredentialsHandler,
  sandboxGroupsHandler,
  sandboxesHandler,
  servicesHandler,
  taskRunsHandler,
  tasksHandler,
  usersHandler,
  webhooksHandler,
  workflowsHandler,
  workflowversionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', blueprintsHandler)
  .route('/', buildSourcesHandler)
  .route('/', cronJobsHandler)
  .route('/', dedicatedIpsHandler)
  .route('/', disksHandler)
  .route('/', envGroupsHandler)
  .route('/', environmentsHandler)
  .route('/', eventsHandler)
  .route('/', flowRunsHandler)
  .route('/', flowsHandler)
  .route('/', keyValueHandler)
  .route('/', logsHandler)
  .route('/', maintenanceHandler)
  .route('/', metricsHandler)
  .route('/', metricsStreamHandler)
  .route('/', notificationSettingsHandler)
  .route('/', organizationsHandler)
  .route('/', ownersHandler)
  .route('/', postgresHandler)
  .route('/', projectsHandler)
  .route('/', redisHandler)
  .route('/', registrycredentialsHandler)
  .route('/', sandboxGroupsHandler)
  .route('/', sandboxesHandler)
  .route('/', servicesHandler)
  .route('/', taskRunsHandler)
  .route('/', tasksHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)
  .route('/', workflowsHandler)
  .route('/', workflowversionsHandler)

export default app
