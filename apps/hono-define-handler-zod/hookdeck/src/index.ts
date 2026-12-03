import { Hono } from 'hono'
import {
  attemptsHandler,
  bookmarksHandler,
  bulkHandler,
  connectionsHandler,
  destinationsHandler,
  eventsHandler,
  integrationsHandler,
  issueTriggersHandler,
  issuesHandler,
  notificationsHandler,
  requestsHandler,
  sourcesHandler,
  teamsHandler,
  transformationsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', attemptsHandler)
  .route('/', bookmarksHandler)
  .route('/', bulkHandler)
  .route('/', connectionsHandler)
  .route('/', destinationsHandler)
  .route('/', eventsHandler)
  .route('/', integrationsHandler)
  .route('/', issueTriggersHandler)
  .route('/', issuesHandler)
  .route('/', notificationsHandler)
  .route('/', requestsHandler)
  .route('/', sourcesHandler)
  .route('/', teamsHandler)
  .route('/', transformationsHandler)

export default app
