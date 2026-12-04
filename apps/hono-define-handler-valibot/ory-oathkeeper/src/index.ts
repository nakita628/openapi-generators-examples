import { Hono } from 'hono'
import {
  decisionsHandler,
  healthHandler,
  rulesHandler,
  versionHandler,
  wellKnownHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', decisionsHandler)
  .route('/', healthHandler)
  .route('/', rulesHandler)
  .route('/', versionHandler)
  .route('/', wellKnownHandler)

export default app
