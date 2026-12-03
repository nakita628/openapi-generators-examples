import { Hono } from 'hono'
import { apiHandler, clusterHandler, namespacesHandler, systemInfoHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', clusterHandler)
  .route('/', namespacesHandler)
  .route('/', systemInfoHandler)

export default app
