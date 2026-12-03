import { Hono } from 'hono'
import {
  apiHandler,
  authHandler,
  edgeHandler,
  healthHandler,
  inviteHandler,
  readyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', authHandler)
  .route('/', edgeHandler)
  .route('/', healthHandler)
  .route('/', inviteHandler)
  .route('/', readyHandler)

export default app
