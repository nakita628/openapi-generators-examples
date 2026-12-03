import { Hono } from 'hono'
import { assignmentHandler, federationHandler, logoutXAmzSsoBearerTokenHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', assignmentHandler)
  .route('/', federationHandler)
  .route('/', logoutXAmzSsoBearerTokenHandler)

export default app
