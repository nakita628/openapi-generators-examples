import { Hono } from 'hono'
import {
  rootHandler,
  apiHandler,
  contentHandler,
  idHandler,
  loginHandler,
  logoutHandler,
  pathHandler,
  pingHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', rootHandler)
  .route('/', apiHandler)
  .route('/', contentHandler)
  .route('/', loginHandler)
  .route('/', logoutHandler)
  .route('/', pingHandler)
  .route('/', idHandler)
  .route('/', pathHandler)

export default app
