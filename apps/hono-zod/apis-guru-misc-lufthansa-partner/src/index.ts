import { Hono } from 'hono'
import {
  baggageHandler,
  offersHandler,
  ordersHandler,
  preflightHandler,
  promotionsHandler,
  referencesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', baggageHandler)
  .route('/', offersHandler)
  .route('/', ordersHandler)
  .route('/', preflightHandler)
  .route('/', promotionsHandler)
  .route('/', referencesHandler)

export default app
