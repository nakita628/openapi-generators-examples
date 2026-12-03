import { Hono } from 'hono'
import {
  rootHandler,
  adminHandler,
  consumersHandler,
  healthyHandler,
  metricsHandler,
  openapiHandler,
  readyHandler,
  topicsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', adminHandler)
  .route('/', consumersHandler)
  .route('/', healthyHandler)
  .route('/', metricsHandler)
  .route('/', openapiHandler)
  .route('/', readyHandler)
  .route('/', topicsHandler)

export default app
