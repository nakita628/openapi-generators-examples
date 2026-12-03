import { Hono } from 'hono'
import {
  autocompleteSuggestionsHandler,
  bannersHandler,
  correctionSearchHandler,
  facetsHandler,
  productSearchHandler,
  searchSuggestionsHandler,
  topSearchesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', autocompleteSuggestionsHandler)
  .route('/', bannersHandler)
  .route('/', correctionSearchHandler)
  .route('/', facetsHandler)
  .route('/', productSearchHandler)
  .route('/', searchSuggestionsHandler)
  .route('/', topSearchesHandler)

export default app
