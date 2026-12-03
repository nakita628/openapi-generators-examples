import { Hono } from 'hono'
import {
  aliasesHandler,
  analyticsHandler,
  collectionsHandler,
  configHandler,
  conversationsHandler,
  curationSetsHandler,
  debugHandler,
  healthHandler,
  keysHandler,
  metricsJsonHandler,
  multiSearchHandler,
  nlSearchModelsHandler,
  operationsHandler,
  presetsHandler,
  statsJsonHandler,
  stemmingHandler,
  stopwordsHandler,
  synonymSetsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', aliasesHandler)
  .route('/', analyticsHandler)
  .route('/', collectionsHandler)
  .route('/', configHandler)
  .route('/', conversationsHandler)
  .route('/', curationSetsHandler)
  .route('/', debugHandler)
  .route('/', healthHandler)
  .route('/', keysHandler)
  .route('/', metricsJsonHandler)
  .route('/', multiSearchHandler)
  .route('/', nlSearchModelsHandler)
  .route('/', operationsHandler)
  .route('/', presetsHandler)
  .route('/', statsJsonHandler)
  .route('/', stemmingHandler)
  .route('/', stopwordsHandler)
  .route('/', synonymSetsHandler)

export default app
