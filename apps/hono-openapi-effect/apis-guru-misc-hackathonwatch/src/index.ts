import { Hono } from 'hono'
import { hackathonsHandler, swaggerDocHandler, swaggerDocJsonHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', hackathonsHandler)
  .route('/', swaggerDocHandler)
  .route('/', swaggerDocJsonHandler)

export default app
