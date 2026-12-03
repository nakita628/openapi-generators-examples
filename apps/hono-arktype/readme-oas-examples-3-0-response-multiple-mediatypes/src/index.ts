import { Hono } from 'hono'
import {
  multipleTypesMultipleExamplesHandler,
  multipleTypesSingleExampleHandler,
  singleTypeMultipleExamplesHandler,
  singleTypeSingleExampleHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', multipleTypesMultipleExamplesHandler)
  .route('/', multipleTypesSingleExampleHandler)
  .route('/', singleTypeMultipleExamplesHandler)
  .route('/', singleTypeSingleExampleHandler)

export default app
