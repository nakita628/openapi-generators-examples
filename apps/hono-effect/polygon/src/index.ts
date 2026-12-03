import { Hono } from 'hono'
import {
  benzingaHandler,
  consumerSpendingHandler,
  cryptoHandler,
  etfGlobalHandler,
  fedHandler,
  forexHandler,
  futuresHandler,
  optionsHandler,
  stocksHandler,
  tmxHandler,
  vXHandler,
  v1Handler,
  v2Handler,
  v3Handler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', benzingaHandler)
  .route('/', consumerSpendingHandler)
  .route('/', cryptoHandler)
  .route('/', etfGlobalHandler)
  .route('/', fedHandler)
  .route('/', forexHandler)
  .route('/', futuresHandler)
  .route('/', optionsHandler)
  .route('/', stocksHandler)
  .route('/', tmxHandler)
  .route('/', vXHandler)
  .route('/', v1Handler)
  .route('/', v2Handler)
  .route('/', v3Handler)

export default app
