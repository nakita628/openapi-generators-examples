import { Hono } from 'hono'
import { devicesHandler, networksHandler, organizationsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', devicesHandler)
  .route('/', networksHandler)
  .route('/', organizationsHandler)

export default app
