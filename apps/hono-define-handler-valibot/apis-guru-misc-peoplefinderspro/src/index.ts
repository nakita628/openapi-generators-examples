import { Hono } from 'hono'
import {
  addressHandler,
  contactHandler,
  emailHandler,
  identityHandler,
  phoneHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', addressHandler)
  .route('/', contactHandler)
  .route('/', emailHandler)
  .route('/', identityHandler)
  .route('/', phoneHandler)

export default app
