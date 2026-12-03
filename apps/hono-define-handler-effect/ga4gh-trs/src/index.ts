import { Hono } from 'hono'
import { serviceInfoHandler, toolClassesHandler, toolsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', serviceInfoHandler)
  .route('/', toolClassesHandler)
  .route('/', toolsHandler)

export default app
