import { Hono } from 'hono'
import { getFullPricingHandler, getPrefixPricingHandler, getPricingHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', getFullPricingHandler)
  .route('/', getPrefixPricingHandler)
  .route('/', getPricingHandler)

export default app
