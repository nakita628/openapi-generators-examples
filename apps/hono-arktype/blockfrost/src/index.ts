import { Hono } from 'hono'
import {
  rootHandler,
  accountsHandler,
  addressesHandler,
  assetsHandler,
  blocksHandler,
  epochsHandler,
  genesisHandler,
  governanceHandler,
  healthHandler,
  ipfsHandler,
  mempoolHandler,
  metadataHandler,
  metricsHandler,
  networkHandler,
  poolsHandler,
  scriptsHandler,
  txHandler,
  txsHandler,
  utilsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', accountsHandler)
  .route('/', addressesHandler)
  .route('/', assetsHandler)
  .route('/', blocksHandler)
  .route('/', epochsHandler)
  .route('/', genesisHandler)
  .route('/', governanceHandler)
  .route('/', healthHandler)
  .route('/', ipfsHandler)
  .route('/', mempoolHandler)
  .route('/', metadataHandler)
  .route('/', metricsHandler)
  .route('/', networkHandler)
  .route('/', poolsHandler)
  .route('/', scriptsHandler)
  .route('/', txHandler)
  .route('/', txsHandler)
  .route('/', utilsHandler)

export default app
