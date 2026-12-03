import { Hono } from 'hono'
import {
  rootHandler,
  aliasesHandler,
  clusterHandler,
  collectionsHandler,
  healthzHandler,
  issuesHandler,
  livezHandler,
  metricsHandler,
  quotasHandler,
  readyzHandler,
  snapshotsHandler,
  telemetryHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', aliasesHandler)
  .route('/', clusterHandler)
  .route('/', collectionsHandler)
  .route('/', healthzHandler)
  .route('/', issuesHandler)
  .route('/', livezHandler)
  .route('/', metricsHandler)
  .route('/', quotasHandler)
  .route('/', readyzHandler)
  .route('/', snapshotsHandler)
  .route('/', telemetryHandler)

export default app
