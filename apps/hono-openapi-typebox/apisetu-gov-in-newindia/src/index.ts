import { Hono } from 'hono'
import {
  cripcHandler,
  cvipcHandler,
  egipcHandler,
  hlipcHandler,
  miipcHandler,
  tripcHandler,
  twipcHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', cripcHandler)
  .route('/', cvipcHandler)
  .route('/', egipcHandler)
  .route('/', hlipcHandler)
  .route('/', miipcHandler)
  .route('/', tripcHandler)
  .route('/', twipcHandler)

export default app
