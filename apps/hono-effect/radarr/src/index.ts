import { Hono } from 'hono'
import {
  rootHandler,
  apiHandler,
  contentHandler,
  feedHandler,
  loggedoutHandler,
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
  .route('/', feedHandler)
  .route('/', loggedoutHandler)
  .route('/', loginHandler)
  .route('/', logoutHandler)
  .route('/', pingHandler)
  .route('/', pathHandler)

export default app
