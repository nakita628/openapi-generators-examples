import { Hono } from 'hono'
import { cemstHandler, cfmstHandler, hscerHandler, micerHandler, sscerHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', cemstHandler)
  .route('/', cfmstHandler)
  .route('/', hscerHandler)
  .route('/', micerHandler)
  .route('/', sscerHandler)

export default app
