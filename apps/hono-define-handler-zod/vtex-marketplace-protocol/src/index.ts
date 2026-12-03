import { Hono } from 'hono'
import {
  accountNameEnvironmentComBrHandler,
  accountNameVtexcommercestableComBrHandler,
  apiHandler,
  fulfillmentEndpointHandler,
  marketplaceServicesEndpointHandler,
  portalVtexcommercestableComBrHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', portalVtexcommercestableComBrHandler)
  .route('/', accountNameEnvironmentComBrHandler)
  .route('/', accountNameVtexcommercestableComBrHandler)
  .route('/', fulfillmentEndpointHandler)
  .route('/', marketplaceServicesEndpointHandler)

export default app
