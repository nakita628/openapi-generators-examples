import { Hono } from 'hono'
import {
  rootHandler,
  accountsHandler,
  addressesHandler,
  catchementAreasHandler,
  creditCardsHandler,
  productsHandler,
  promotionalCodesHandler,
  ridesHandler,
  ridesPagePagePerPagePerPageHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', accountsHandler)
  .route('/', addressesHandler)
  .route('/', catchementAreasHandler)
  .route('/', creditCardsHandler)
  .route('/', productsHandler)
  .route('/', promotionalCodesHandler)
  .route('/', ridesHandler)
  .route('/', ridesPagePagePerPagePerPageHandler)
  .route('/', versionHandler)

export default app
