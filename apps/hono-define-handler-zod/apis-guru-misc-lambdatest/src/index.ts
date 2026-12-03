import { Hono } from 'hono'
import {
  rootHandler,
  devicesHandler,
  locationsHandler,
  osBrowsersHandler,
  profilesHandler,
  resolutionsHandler,
  stopHandler,
  testIdHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', devicesHandler)
  .route('/', locationsHandler)
  .route('/', osBrowsersHandler)
  .route('/', profilesHandler)
  .route('/', resolutionsHandler)
  .route('/', stopHandler)
  .route('/', testIdHandler)

export default app
