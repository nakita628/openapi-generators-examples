import { Hono } from 'hono'
import {
  chromeHandler,
  libreofficeHandler,
  mergeHandler,
  wkhtmltopdfHandler,
  zebraHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', chromeHandler)
  .route('/', libreofficeHandler)
  .route('/', mergeHandler)
  .route('/', wkhtmltopdfHandler)
  .route('/', zebraHandler)

export default app
