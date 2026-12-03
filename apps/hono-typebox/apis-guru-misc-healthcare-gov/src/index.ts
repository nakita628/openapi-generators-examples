import { Hono } from 'hono'
import {
  apiHandler,
  blogHandler,
  esHandler,
  glossaryHandler,
  pageNamemediaTypeExtensionHandler,
  questionHandler,
  stateNamemediaTypeExtensionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', blogHandler)
  .route('/', esHandler)
  .route('/', glossaryHandler)
  .route('/', questionHandler)
  .route('/', pageNamemediaTypeExtensionHandler)
  .route('/', stateNamemediaTypeExtensionHandler)

export default app
