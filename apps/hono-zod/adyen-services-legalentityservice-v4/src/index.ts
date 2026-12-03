import { Hono } from 'hono'
import {
  businessLinesHandler,
  documentsHandler,
  legalEntitiesHandler,
  themesHandler,
  transferInstrumentsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', businessLinesHandler)
  .route('/', documentsHandler)
  .route('/', legalEntitiesHandler)
  .route('/', themesHandler)
  .route('/', transferInstrumentsHandler)

export default app
