import { Hono } from 'hono'
import {
  instancesHandler,
  orgStackRegionsHandler,
  orgsHandler,
  pluginsHandler,
  pluginsMarketplaceHandler,
  stackRegionsHandler,
  v1Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', instancesHandler)
  .route('/', orgStackRegionsHandler)
  .route('/', orgsHandler)
  .route('/', pluginsHandler)
  .route('/', pluginsMarketplaceHandler)
  .route('/', stackRegionsHandler)
  .route('/', v1Handler)

export default app
