import { Hono } from 'hono'
import {
  autocompleteHandler,
  bulkHandler,
  deleteHandler,
  insertHandler,
  pqHandler,
  replaceHandler,
  searchHandler,
  sqlHandler,
  tableHandler,
  tokenHandler,
  updateHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', autocompleteHandler)
  .route('/', bulkHandler)
  .route('/', deleteHandler)
  .route('/', insertHandler)
  .route('/', pqHandler)
  .route('/', replaceHandler)
  .route('/', searchHandler)
  .route('/', sqlHandler)
  .route('/', tokenHandler)
  .route('/', updateHandler)
  .route('/', tableHandler)

export default app
