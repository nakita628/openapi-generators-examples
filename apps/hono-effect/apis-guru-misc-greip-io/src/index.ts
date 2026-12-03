import { Hono } from 'hono'
import {
  badWordsHandler,
  bulkLookupHandler,
  countryHandler,
  geoIpHandler,
  ipLookupHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', badWordsHandler)
  .route('/', bulkLookupHandler)
  .route('/', countryHandler)
  .route('/', geoIpHandler)
  .route('/', ipLookupHandler)

export default app
