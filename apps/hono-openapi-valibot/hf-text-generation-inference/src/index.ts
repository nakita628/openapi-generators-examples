import { Hono } from 'hono'
import {
  rootHandler,
  chatTokenizeHandler,
  generateHandler,
  generateStreamHandler,
  healthHandler,
  infoHandler,
  invocationsHandler,
  metricsHandler,
  tokenizeHandler,
  v1Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', chatTokenizeHandler)
  .route('/', generateHandler)
  .route('/', generateStreamHandler)
  .route('/', healthHandler)
  .route('/', infoHandler)
  .route('/', invocationsHandler)
  .route('/', metricsHandler)
  .route('/', tokenizeHandler)
  .route('/', v1Handler)

export default app
