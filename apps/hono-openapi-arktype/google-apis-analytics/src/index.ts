import { Hono } from 'hono'
import {
  dataHandler,
  managementHandler,
  metadataHandler,
  provisioningHandler,
  userDeletionHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', dataHandler)
  .route('/', managementHandler)
  .route('/', metadataHandler)
  .route('/', provisioningHandler)
  .route('/', userDeletionHandler)

export default app
