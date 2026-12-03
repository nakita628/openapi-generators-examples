import { Hono } from 'hono'
import { hpcerHandler, hscerHandler, hsmgrHandler, spcerHandler, sscerHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', hpcerHandler)
  .route('/', hscerHandler)
  .route('/', hsmgrHandler)
  .route('/', spcerHandler)
  .route('/', sscerHandler)

export default app
