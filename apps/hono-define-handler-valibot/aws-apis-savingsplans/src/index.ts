import { Hono } from 'hono'
import {
  createSavingsPlanHandler,
  deleteQueuedSavingsPlanHandler,
  describeSavingsPlanRatesHandler,
  describeSavingsPlansHandler,
  describeSavingsPlansOfferingRatesHandler,
  describeSavingsPlansOfferingsHandler,
  listTagsForResourceHandler,
  tagResourceHandler,
  untagResourceHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', createSavingsPlanHandler)
  .route('/', deleteQueuedSavingsPlanHandler)
  .route('/', describeSavingsPlanRatesHandler)
  .route('/', describeSavingsPlansHandler)
  .route('/', describeSavingsPlansOfferingRatesHandler)
  .route('/', describeSavingsPlansOfferingsHandler)
  .route('/', listTagsForResourceHandler)
  .route('/', tagResourceHandler)
  .route('/', untagResourceHandler)

export default app
