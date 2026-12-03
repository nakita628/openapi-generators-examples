import { Hono } from 'hono'
import {
  facetsHandler,
  openSearchHandler,
  openSearchDescriptionHandler,
  suggestHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', facetsHandler)
  .route('/', openSearchHandler)
  .route('/', openSearchDescriptionHandler)
  .route('/', suggestHandler)

export default app
