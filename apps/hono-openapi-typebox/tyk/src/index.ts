import { Hono } from 'hono'
import { helloHandler, listenPathHandler, readyHandler, tykHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', helloHandler)
  .route('/', readyHandler)
  .route('/', tykHandler)
  .route('/', listenPathHandler)

export default app
