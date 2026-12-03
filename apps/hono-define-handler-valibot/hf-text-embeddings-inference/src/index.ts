import { Hono } from 'hono'
import {
  decodeHandler,
  embedHandler,
  embedAllHandler,
  embedSparseHandler,
  healthHandler,
  infoHandler,
  metricsHandler,
  predictHandler,
  rerankHandler,
  similarityHandler,
  tokenizeHandler,
  v1Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', decodeHandler)
  .route('/', embedHandler)
  .route('/', embedAllHandler)
  .route('/', embedSparseHandler)
  .route('/', healthHandler)
  .route('/', infoHandler)
  .route('/', metricsHandler)
  .route('/', predictHandler)
  .route('/', rerankHandler)
  .route('/', similarityHandler)
  .route('/', tokenizeHandler)
  .route('/', v1Handler)

export default app
