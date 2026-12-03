import { Hono } from 'hono'
import { mostemailedHandler, mostsharedHandler, mostviewedHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', mostemailedHandler)
  .route('/', mostsharedHandler)
  .route('/', mostviewedHandler)

export default app
