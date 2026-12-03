import { Hono } from 'hono'
import {
  listJsonHandler,
  metricsJsonHandler,
  providerHandler,
  providerJsonHandler,
  providersJsonHandler,
  specsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', listJsonHandler)
  .route('/', metricsJsonHandler)
  .route('/', providersJsonHandler)
  .route('/', specsHandler)
  .route('/', providerHandler)
  .route('/', providerJsonHandler)

export default app
