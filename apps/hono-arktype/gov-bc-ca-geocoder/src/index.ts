import { Hono } from 'hono'
import {
  addressesOutputFormatHandler,
  intersectionsHandler,
  occupantsHandler,
  parcelsHandler,
  sitesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', intersectionsHandler)
  .route('/', occupantsHandler)
  .route('/', parcelsHandler)
  .route('/', sitesHandler)
  .route('/', addressesOutputFormatHandler)

export default app
