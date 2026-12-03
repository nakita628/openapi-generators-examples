import { Hono } from 'hono'
import { assetsHandler, factorsHandler, portfolioHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', assetsHandler)
  .route('/', factorsHandler)
  .route('/', portfolioHandler)

export default app
