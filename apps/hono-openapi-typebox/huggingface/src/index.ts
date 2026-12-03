import { Hono } from 'hono'
import {
  apiHandler,
  bucketsHandler,
  containersHandler,
  datasetsHandler,
  namespaceHandler,
  oauthHandler,
  spacesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', apiHandler)
  .route('/', bucketsHandler)
  .route('/', containersHandler)
  .route('/', datasetsHandler)
  .route('/', oauthHandler)
  .route('/', spacesHandler)
  .route('/', namespaceHandler)

export default app
