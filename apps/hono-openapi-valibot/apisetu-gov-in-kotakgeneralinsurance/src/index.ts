import { Hono } from 'hono'
import {
  cripcHandler,
  cvipcHandler,
  gicerHandler,
  hlipcHandler,
  hmipcHandler,
  twipcHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', cripcHandler)
  .route('/', cvipcHandler)
  .route('/', gicerHandler)
  .route('/', hlipcHandler)
  .route('/', hmipcHandler)
  .route('/', twipcHandler)

export default app
