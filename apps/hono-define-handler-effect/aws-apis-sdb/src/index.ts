import { Hono } from 'hono'
import {
  actionBatchDeleteAttributesHandler,
  actionBatchPutAttributesHandler,
  actionCreateDomainHandler,
  actionDeleteAttributesHandler,
  actionDeleteDomainHandler,
  actionDomainMetadataHandler,
  actionGetAttributesHandler,
  actionListDomainsHandler,
  actionPutAttributesHandler,
  actionSelectHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionBatchDeleteAttributesHandler)
  .route('/', actionBatchPutAttributesHandler)
  .route('/', actionCreateDomainHandler)
  .route('/', actionDeleteAttributesHandler)
  .route('/', actionDeleteDomainHandler)
  .route('/', actionDomainMetadataHandler)
  .route('/', actionGetAttributesHandler)
  .route('/', actionListDomainsHandler)
  .route('/', actionPutAttributesHandler)
  .route('/', actionSelectHandler)

export default app
