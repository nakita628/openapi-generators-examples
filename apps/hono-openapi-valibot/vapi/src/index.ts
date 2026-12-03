import { Hono } from 'hono'
import {
  analyticsHandler,
  assistantHandler,
  callHandler,
  campaignHandler,
  chatHandler,
  evalHandler,
  fileHandler,
  observabilityHandler,
  phoneNumberHandler,
  providerHandler,
  reportingHandler,
  sessionHandler,
  squadHandler,
  structuredOutputHandler,
  toolHandler,
  trafficAllocationsHandler,
  v2Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', analyticsHandler)
  .route('/', assistantHandler)
  .route('/', callHandler)
  .route('/', campaignHandler)
  .route('/', chatHandler)
  .route('/', evalHandler)
  .route('/', fileHandler)
  .route('/', observabilityHandler)
  .route('/', phoneNumberHandler)
  .route('/', providerHandler)
  .route('/', reportingHandler)
  .route('/', sessionHandler)
  .route('/', squadHandler)
  .route('/', structuredOutputHandler)
  .route('/', toolHandler)
  .route('/', trafficAllocationsHandler)
  .route('/', v2Handler)

export default app
