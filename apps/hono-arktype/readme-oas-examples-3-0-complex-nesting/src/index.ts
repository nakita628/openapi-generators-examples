import { Hono } from 'hono'
import { anythingHandler, multischemaHandler, topLevelObjectHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', anythingHandler)
  .route('/', multischemaHandler)
  .route('/', topLevelObjectHandler)

export default app
