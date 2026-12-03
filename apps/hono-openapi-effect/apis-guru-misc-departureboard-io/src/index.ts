import { Hono } from 'hono'
import {
  getArrivalsAndDeparturesByCrsHandler,
  getArrivalsByCrsHandler,
  getDeparturesByCrsHandler,
  getFastestDeparturesByCrsHandler,
  getNextDeparturesByCrsHandler,
  getServiceDetailsByIdHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', getArrivalsAndDeparturesByCrsHandler)
  .route('/', getArrivalsByCrsHandler)
  .route('/', getDeparturesByCrsHandler)
  .route('/', getFastestDeparturesByCrsHandler)
  .route('/', getNextDeparturesByCrsHandler)
  .route('/', getServiceDetailsByIdHandler)

export default app
