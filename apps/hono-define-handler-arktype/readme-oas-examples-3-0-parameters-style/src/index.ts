import { Hono } from 'hono'
import {
  anythingHandler,
  cookiesHandler,
  cookiesFormExplodedHandler,
  cookiesFormNonExplodedHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', anythingHandler)
  .route('/', cookiesHandler)
  .route('/', cookiesFormExplodedHandler)
  .route('/', cookiesFormNonExplodedHandler)

export default app
