import { Hono } from 'hono'
import {
  rootHandler,
  apiHandler,
  checkHandler,
  healthzHandler,
  jsonHandler,
  metricsHandler,
  openapiJsonHandler,
  openapiYamlHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', apiHandler)
  .route('/', checkHandler)
  .route('/', healthzHandler)
  .route('/', jsonHandler)
  .route('/', metricsHandler)
  .route('/', openapiJsonHandler)
  .route('/', openapiYamlHandler)

export default app
