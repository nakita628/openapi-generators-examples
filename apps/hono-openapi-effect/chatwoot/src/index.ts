import { Hono } from 'hono'
import {
  accountsHandler,
  apiHandler,
  platformHandler,
  publicHandler,
  surveyHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', apiHandler)
  .route('/', platformHandler)
  .route('/', publicHandler)
  .route('/', surveyHandler)

export default app
