import { Hono } from 'hono'
import { dataIntegrationsHandler, eventIntegrationsHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', dataIntegrationsHandler)
  .route('/', eventIntegrationsHandler)
  .route('/', tagsHandler)

export default app
