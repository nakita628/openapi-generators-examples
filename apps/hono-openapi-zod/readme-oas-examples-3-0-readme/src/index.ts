import { Hono } from 'hono'
import {
  rootHandler,
  apiRegistryHandler,
  apiSpecificationHandler,
  applyHandler,
  categoriesHandler,
  changelogsHandler,
  custompagesHandler,
  docsHandler,
  schemaHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', apiRegistryHandler)
  .route('/', apiSpecificationHandler)
  .route('/', applyHandler)
  .route('/', categoriesHandler)
  .route('/', changelogsHandler)
  .route('/', custompagesHandler)
  .route('/', docsHandler)
  .route('/', schemaHandler)
  .route('/', versionHandler)

export default app
