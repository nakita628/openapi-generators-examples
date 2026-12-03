import { Hono } from 'hono'
import {
  rootHandler,
  apiSpecificationHandler,
  categoriesHandler,
  changelogsHandler,
  custompagesHandler,
  docsHandler,
  errorsHandler,
  swaggerHandler,
  versionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', apiSpecificationHandler)
  .route('/', categoriesHandler)
  .route('/', changelogsHandler)
  .route('/', custompagesHandler)
  .route('/', docsHandler)
  .route('/', errorsHandler)
  .route('/', swaggerHandler)
  .route('/', versionHandler)

export default app
