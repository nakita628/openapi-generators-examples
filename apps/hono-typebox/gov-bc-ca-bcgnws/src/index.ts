import { Hono } from 'hono'
import {
  featureCategoriesHandler,
  featureClassesHandler,
  featureTypesHandler,
  featuresHandler,
  nameAuthoritiesHandler,
  namesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', featureCategoriesHandler)
  .route('/', featureClassesHandler)
  .route('/', featureTypesHandler)
  .route('/', featuresHandler)
  .route('/', nameAuthoritiesHandler)
  .route('/', namesHandler)

export default app
