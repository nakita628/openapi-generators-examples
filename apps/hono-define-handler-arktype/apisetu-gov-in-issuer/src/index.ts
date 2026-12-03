import { Hono } from 'hono'
import { yourPullDocRequestApiPathHandler, yourPullUriRequestApiPathHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', yourPullDocRequestApiPathHandler)
  .route('/', yourPullUriRequestApiPathHandler)

export default app
