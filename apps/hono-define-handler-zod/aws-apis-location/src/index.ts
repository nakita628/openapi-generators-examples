import { Hono } from 'hono'
import {
  geofencingHandler,
  mapsHandler,
  metadataHandler,
  placesHandler,
  routesHandler,
  tagsHandler,
  trackingHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', geofencingHandler)
  .route('/', mapsHandler)
  .route('/', metadataHandler)
  .route('/', placesHandler)
  .route('/', routesHandler)
  .route('/', tagsHandler)
  .route('/', trackingHandler)

export default app
