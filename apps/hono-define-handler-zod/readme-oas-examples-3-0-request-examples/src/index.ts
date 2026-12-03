import { Hono } from 'hono'
import {
  parameterExamplesHandler,
  requestBodyHandler,
  requestBodyFormDataExampleHandler,
  requestBodyMultiMediaTypesHandler,
  requestBodyPrimitiveExampleHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', parameterExamplesHandler)
  .route('/', requestBodyHandler)
  .route('/', requestBodyFormDataExampleHandler)
  .route('/', requestBodyMultiMediaTypesHandler)
  .route('/', requestBodyPrimitiveExampleHandler)

export default app
