import { Hono } from 'hono'
import {
  anyOfWithTypeHandler,
  anythingHandler,
  oneOfComplexHandler,
  oneOfWithTypeHandler,
  petsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', anyOfWithTypeHandler)
  .route('/', anythingHandler)
  .route('/', oneOfComplexHandler)
  .route('/', oneOfWithTypeHandler)
  .route('/', petsHandler)

export default app
