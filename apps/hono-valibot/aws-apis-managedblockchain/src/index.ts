import { Hono } from 'hono'
import { accessorsHandler, invitationsHandler, networksHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', accessorsHandler)
  .route('/', invitationsHandler)
  .route('/', networksHandler)
  .route('/', tagsHandler)

export default app
