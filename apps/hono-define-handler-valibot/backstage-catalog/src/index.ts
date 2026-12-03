import { Hono } from 'hono'
import {
  analyzeLocationHandler,
  entitiesHandler,
  entityFacetsHandler,
  locationsHandler,
  refreshHandler,
  validateEntityHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', analyzeLocationHandler)
  .route('/', entitiesHandler)
  .route('/', entityFacetsHandler)
  .route('/', locationsHandler)
  .route('/', refreshHandler)
  .route('/', validateEntityHandler)

export default app
