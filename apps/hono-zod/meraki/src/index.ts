import { Hono } from 'hono'
import {
  administeredHandler,
  devicesHandler,
  networksHandler,
  organizationsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', administeredHandler)
  .route('/', devicesHandler)
  .route('/', networksHandler)
  .route('/', organizationsHandler)

export default app
