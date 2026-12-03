import { Hono } from 'hono'
import {
  accountsHandler,
  adclientsHandler,
  associationsessionsHandler,
  reportsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', adclientsHandler)
  .route('/', associationsessionsHandler)
  .route('/', reportsHandler)

export default app
