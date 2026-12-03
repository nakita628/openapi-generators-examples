import { Hono } from 'hono'
import { queryV1QueryBackendServiceHandler, queryV1QueryFrontendServiceHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', queryV1QueryBackendServiceHandler)
  .route('/', queryV1QueryFrontendServiceHandler)

export default app
