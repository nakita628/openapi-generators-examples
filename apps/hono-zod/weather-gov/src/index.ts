import { Hono } from 'hono'
import {
  alertsHandler,
  aviationHandler,
  glossaryHandler,
  gridpointsHandler,
  iconsHandler,
  officesHandler,
  pointsHandler,
  productsHandler,
  radarHandler,
  radioHandler,
  stationsHandler,
  thumbnailsHandler,
  zonesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', alertsHandler)
  .route('/', aviationHandler)
  .route('/', glossaryHandler)
  .route('/', gridpointsHandler)
  .route('/', iconsHandler)
  .route('/', officesHandler)
  .route('/', pointsHandler)
  .route('/', productsHandler)
  .route('/', radarHandler)
  .route('/', radioHandler)
  .route('/', stationsHandler)
  .route('/', thumbnailsHandler)
  .route('/', zonesHandler)

export default app
