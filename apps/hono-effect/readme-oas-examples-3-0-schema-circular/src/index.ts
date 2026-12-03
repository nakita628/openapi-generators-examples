import { Hono } from 'hono'
import { circularHandler, nestedTestHandler, notQuiteCircularHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', circularHandler)
  .route('/', nestedTestHandler)
  .route('/', notQuiteCircularHandler)

export default app
