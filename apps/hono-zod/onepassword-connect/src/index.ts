import { Hono } from 'hono'
import {
  activityHandler,
  healthHandler,
  heartbeatHandler,
  metricsHandler,
  vaultsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', activityHandler)
  .route('/', healthHandler)
  .route('/', heartbeatHandler)
  .route('/', metricsHandler)
  .route('/', vaultsHandler)

export default app
