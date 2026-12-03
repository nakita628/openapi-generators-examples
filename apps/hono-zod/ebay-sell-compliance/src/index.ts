import { Hono } from 'hono'
import {
  listingViolationHandler,
  listingViolationSummaryHandler,
  suppressListingViolationHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', listingViolationHandler)
  .route('/', listingViolationSummaryHandler)
  .route('/', suppressListingViolationHandler)

export default app
