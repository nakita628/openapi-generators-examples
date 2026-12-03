import { Hono } from 'hono'
import {
  chartsHandler,
  connectionShapesHandler,
  documentsHandler,
  groupsHandler,
  imagesHandler,
  shapeTreesHandler,
  shapesHandler,
  sharedHandler,
  slidesHandler,
  smartArtsHandler,
  tablesHandler,
  themesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', chartsHandler)
  .route('/', connectionShapesHandler)
  .route('/', documentsHandler)
  .route('/', groupsHandler)
  .route('/', imagesHandler)
  .route('/', shapeTreesHandler)
  .route('/', shapesHandler)
  .route('/', sharedHandler)
  .route('/', slidesHandler)
  .route('/', smartArtsHandler)
  .route('/', tablesHandler)
  .route('/', themesHandler)

export default app
