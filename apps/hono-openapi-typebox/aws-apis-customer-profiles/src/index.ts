import { Hono } from 'hono'
import { domainsHandler, integrationsHandler, tagsHandler, templatesHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', domainsHandler)
  .route('/', integrationsHandler)
  .route('/', tagsHandler)
  .route('/', templatesHandler)

export default app
