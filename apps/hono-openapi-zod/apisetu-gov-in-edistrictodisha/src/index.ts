import { Hono } from 'hono'
import {
  ctcerHandler,
  ewcerHandler,
  lhcerHandler,
  obcerHandler,
  ror1bHandler,
  slcerHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', ctcerHandler)
  .route('/', ewcerHandler)
  .route('/', lhcerHandler)
  .route('/', obcerHandler)
  .route('/', ror1bHandler)
  .route('/', slcerHandler)

export default app
