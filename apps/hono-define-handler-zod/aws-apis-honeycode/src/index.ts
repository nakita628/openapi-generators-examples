import { Hono } from 'hono'
import { screendataHandler, tagsHandler, workbooksHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', screendataHandler)
  .route('/', tagsHandler)
  .route('/', workbooksHandler)

export default app
