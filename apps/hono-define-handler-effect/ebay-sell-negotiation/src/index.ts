import { Hono } from 'hono'
import { findEligibleItemsHandler, sendOfferToInterestedBuyersHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', findEligibleItemsHandler)
  .route('/', sendOfferToInterestedBuyersHandler)

export default app
