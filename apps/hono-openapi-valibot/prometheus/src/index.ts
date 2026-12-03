import { Hono } from 'hono'
import {
  adminHandler,
  alertmanagersHandler,
  alertsHandler,
  featuresHandler,
  formatQueryHandler,
  labelHandler,
  labelsHandler,
  metadataHandler,
  notificationsHandler,
  otlpHandler,
  parseQueryHandler,
  queryHandler,
  queryCostHandler,
  queryExemplarsHandler,
  queryRangeHandler,
  queryRangeCostHandler,
  readHandler,
  rulesHandler,
  scrapePoolsHandler,
  searchHandler,
  seriesHandler,
  statusHandler,
  targetsHandler,
  writeHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', alertmanagersHandler)
  .route('/', alertsHandler)
  .route('/', featuresHandler)
  .route('/', formatQueryHandler)
  .route('/', labelHandler)
  .route('/', labelsHandler)
  .route('/', metadataHandler)
  .route('/', notificationsHandler)
  .route('/', otlpHandler)
  .route('/', parseQueryHandler)
  .route('/', queryHandler)
  .route('/', queryCostHandler)
  .route('/', queryExemplarsHandler)
  .route('/', queryRangeHandler)
  .route('/', queryRangeCostHandler)
  .route('/', readHandler)
  .route('/', rulesHandler)
  .route('/', scrapePoolsHandler)
  .route('/', searchHandler)
  .route('/', seriesHandler)
  .route('/', statusHandler)
  .route('/', targetsHandler)
  .route('/', writeHandler)

export default app
