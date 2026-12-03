import { Hono } from 'hono'
import {
  billsHandler,
  committeesHandler,
  eventsHandler,
  jurisdictionsHandler,
  metricsHandler,
  peopleHandler,
  peopleGeoHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', billsHandler)
  .route('/', committeesHandler)
  .route('/', eventsHandler)
  .route('/', jurisdictionsHandler)
  .route('/', metricsHandler)
  .route('/', peopleHandler)
  .route('/', peopleGeoHandler)

export default app
