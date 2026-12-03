import { Hono } from 'hono'
import {
  checkHandler,
  controlHandler,
  formatHandler,
  networkUnblockHandler,
  psd2Handler,
  searchHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', checkHandler)
  .route('/', controlHandler)
  .route('/', networkUnblockHandler)
  .route('/', psd2Handler)
  .route('/', searchHandler)
  .route('/', formatHandler)

export default app
