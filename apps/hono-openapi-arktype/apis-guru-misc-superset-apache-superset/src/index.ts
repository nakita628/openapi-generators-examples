import { Hono } from 'hono'
import {
  annotationLayerHandler,
  asyncEventHandler,
  cachekeyHandler,
  chartHandler,
  cssTemplateHandler,
  dashboardHandler,
  databaseHandler,
  datasetHandler,
  logHandler,
  menuHandler,
  openapiHandler,
  queryHandler,
  reportHandler,
  savedQueryHandler,
  securityHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', annotationLayerHandler)
  .route('/', asyncEventHandler)
  .route('/', cachekeyHandler)
  .route('/', chartHandler)
  .route('/', cssTemplateHandler)
  .route('/', dashboardHandler)
  .route('/', databaseHandler)
  .route('/', datasetHandler)
  .route('/', logHandler)
  .route('/', menuHandler)
  .route('/', openapiHandler)
  .route('/', queryHandler)
  .route('/', reportHandler)
  .route('/', savedQueryHandler)
  .route('/', securityHandler)

export default app
