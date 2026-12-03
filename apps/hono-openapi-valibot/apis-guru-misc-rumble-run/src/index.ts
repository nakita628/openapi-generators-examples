import { Hono } from 'hono'
import { accountHandler, exportHandler, orgHandler, releasesHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountHandler)
  .route('/', exportHandler)
  .route('/', orgHandler)
  .route('/', releasesHandler)

export default app
