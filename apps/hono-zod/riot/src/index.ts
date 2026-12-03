import { Hono } from 'hono'
import {
  lolHandler,
  lorHandler,
  riftboundHandler,
  riotHandler,
  tftHandler,
  valHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', lolHandler)
  .route('/', lorHandler)
  .route('/', riftboundHandler)
  .route('/', riotHandler)
  .route('/', tftHandler)
  .route('/', valHandler)

export default app
