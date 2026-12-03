import { Hono } from 'hono'
import { jobtemplatesHandler, tagsHandler, virtualclustersHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', jobtemplatesHandler)
  .route('/', tagsHandler)
  .route('/', virtualclustersHandler)

export default app
