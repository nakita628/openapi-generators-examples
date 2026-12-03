import { Hono } from 'hono'
import {
  agentsHandler,
  arizePhoenixVersionHandler,
  authHandler,
  healthzHandler,
  oauth2Handler,
  readyzHandler,
  v1Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', agentsHandler)
  .route('/', arizePhoenixVersionHandler)
  .route('/', authHandler)
  .route('/', healthzHandler)
  .route('/', oauth2Handler)
  .route('/', readyzHandler)
  .route('/', v1Handler)

export default app
