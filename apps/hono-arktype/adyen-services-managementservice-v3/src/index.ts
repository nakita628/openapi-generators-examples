import { Hono } from 'hono'
import {
  companiesHandler,
  meHandler,
  merchantsHandler,
  storesHandler,
  terminalsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', companiesHandler)
  .route('/', meHandler)
  .route('/', merchantsHandler)
  .route('/', storesHandler)
  .route('/', terminalsHandler)

export default app
