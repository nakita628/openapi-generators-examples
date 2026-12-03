import { Hono } from 'hono'
import {
  rootHandler,
  apiHandler,
  batchHandler,
  bucketsHandler,
  contributeJsonHandler,
  heartbeatHandler,
  lbheartbeatHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', apiHandler)
  .route('/', batchHandler)
  .route('/', bucketsHandler)
  .route('/', contributeJsonHandler)
  .route('/', heartbeatHandler)
  .route('/', lbheartbeatHandler)
  .route('/', versionHandler)

export default app
