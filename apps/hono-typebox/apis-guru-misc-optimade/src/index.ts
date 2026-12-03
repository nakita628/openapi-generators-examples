import { Hono } from 'hono'
import {
  infoHandler,
  linksHandler,
  referencesHandler,
  structuresHandler,
  versionsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', infoHandler)
  .route('/', linksHandler)
  .route('/', referencesHandler)
  .route('/', structuresHandler)
  .route('/', versionsHandler)

export default app
