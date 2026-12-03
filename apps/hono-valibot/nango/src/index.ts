import { Hono } from 'hono'
import {
  actionHandler,
  catalogHandler,
  connectHandler,
  connectionHandler,
  connectionsHandler,
  environmentHandler,
  environmentVariablesHandler,
  environmentsHandler,
  functionsHandler,
  integrationsHandler,
  providersHandler,
  proxyHandler,
  recordsHandler,
  scriptsHandler,
  syncHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionHandler)
  .route('/', catalogHandler)
  .route('/', connectHandler)
  .route('/', connectionHandler)
  .route('/', connectionsHandler)
  .route('/', environmentHandler)
  .route('/', environmentVariablesHandler)
  .route('/', environmentsHandler)
  .route('/', functionsHandler)
  .route('/', integrationsHandler)
  .route('/', providersHandler)
  .route('/', proxyHandler)
  .route('/', recordsHandler)
  .route('/', scriptsHandler)
  .route('/', syncHandler)

export default app
