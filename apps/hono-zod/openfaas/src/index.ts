import { Hono } from 'hono'
import {
  asyncFunctionHandler,
  functionHandler,
  healthzHandler,
  metricsHandler,
  systemHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', asyncFunctionHandler)
  .route('/', functionHandler)
  .route('/', healthzHandler)
  .route('/', metricsHandler)
  .route('/', systemHandler)

export default app
