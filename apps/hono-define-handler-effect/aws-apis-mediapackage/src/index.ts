import { Hono } from 'hono'
import {
  channelsHandler,
  harvestJobsHandler,
  originEndpointsHandler,
  tagsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', channelsHandler)
  .route('/', harvestJobsHandler)
  .route('/', originEndpointsHandler)
  .route('/', tagsHandler)

export default app
