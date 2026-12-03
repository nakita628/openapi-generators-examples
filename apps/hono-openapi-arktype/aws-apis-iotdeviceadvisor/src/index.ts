import { Hono } from 'hono'
import { endpointHandler, suiteDefinitionsHandler, suiteRunsHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', endpointHandler)
  .route('/', suiteDefinitionsHandler)
  .route('/', suiteRunsHandler)
  .route('/', tagsHandler)

export default app
