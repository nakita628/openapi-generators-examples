import { Hono } from 'hono'
import {
  _1Handler,
  accountCopyIndexHandler,
  browseObjectsHandler,
  chunkedBatchHandler,
  deleteObjectsHandler,
  generateSecuredApiKeyHandler,
  indexExistsHandler,
  partialUpdateObjectsHandler,
  partialUpdateObjectsWithTransformationHandler,
  pathHandler,
  replaceAllObjectsHandler,
  replaceAllObjectsWithTransformationHandler,
  saveObjectsHandler,
  saveObjectsWithTransformationHandler,
  setClientApiKeyHandler,
  waitForApiKeyHandler,
  waitForAppTaskHandler,
  waitForTaskHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', _1Handler)
  .route('/', accountCopyIndexHandler)
  .route('/', browseObjectsHandler)
  .route('/', chunkedBatchHandler)
  .route('/', deleteObjectsHandler)
  .route('/', generateSecuredApiKeyHandler)
  .route('/', indexExistsHandler)
  .route('/', partialUpdateObjectsHandler)
  .route('/', partialUpdateObjectsWithTransformationHandler)
  .route('/', replaceAllObjectsHandler)
  .route('/', replaceAllObjectsWithTransformationHandler)
  .route('/', saveObjectsHandler)
  .route('/', saveObjectsWithTransformationHandler)
  .route('/', setClientApiKeyHandler)
  .route('/', waitForApiKeyHandler)
  .route('/', waitForAppTaskHandler)
  .route('/', waitForTaskHandler)
  .route('/', pathHandler)

export default app
