import { Hono } from 'hono'
import {
  rootHandler,
  accountHandler,
  blockHandler,
  blockchainHandler,
  contractHandler,
  echoHandler,
  erc20Handler,
  keyHandler,
  transactionHandler,
  versionHandler,
  walletHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', accountHandler)
  .route('/', blockHandler)
  .route('/', blockchainHandler)
  .route('/', contractHandler)
  .route('/', echoHandler)
  .route('/', erc20Handler)
  .route('/', keyHandler)
  .route('/', transactionHandler)
  .route('/', versionHandler)
  .route('/', walletHandler)

export default app
