import { Hono } from 'hono'
import {
  hypernymsHandler,
  hyponymsHandler,
  inflectionsHandler,
  lmHandler,
  sensesHandler,
  valuesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', hypernymsHandler)
  .route('/', hyponymsHandler)
  .route('/', inflectionsHandler)
  .route('/', lmHandler)
  .route('/', sensesHandler)
  .route('/', valuesHandler)

export default app
