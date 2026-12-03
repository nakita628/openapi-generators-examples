import { Hono } from 'hono'
import {
  adminHandler,
  healthHandler,
  schemasHandler,
  selfServiceHandler,
  sessionsHandler,
  versionHandler,
  wellKnownHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', healthHandler)
  .route('/', schemasHandler)
  .route('/', selfServiceHandler)
  .route('/', sessionsHandler)
  .route('/', versionHandler)
  .route('/', wellKnownHandler)

export default app
