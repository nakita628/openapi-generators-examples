import { Hono } from 'hono'
import {
  adminHandler,
  healthHandler,
  namespacesHandler,
  oplHandler,
  relationTuplesHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', healthHandler)
  .route('/', namespacesHandler)
  .route('/', oplHandler)
  .route('/', relationTuplesHandler)
  .route('/', versionHandler)

export default app
