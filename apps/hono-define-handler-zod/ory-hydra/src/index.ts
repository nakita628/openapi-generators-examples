import { Hono } from 'hono'
import {
  adminHandler,
  credentialsHandler,
  healthHandler,
  oauth2Handler,
  userinfoHandler,
  versionHandler,
  wellKnownHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', adminHandler)
  .route('/', credentialsHandler)
  .route('/', healthHandler)
  .route('/', oauth2Handler)
  .route('/', userinfoHandler)
  .route('/', versionHandler)
  .route('/', wellKnownHandler)

export default app
