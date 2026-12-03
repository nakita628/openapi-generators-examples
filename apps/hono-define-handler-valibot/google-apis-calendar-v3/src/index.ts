import { Hono } from 'hono'
import {
  calendarsHandler,
  channelsHandler,
  colorsHandler,
  freeBusyHandler,
  usersHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', calendarsHandler)
  .route('/', channelsHandler)
  .route('/', colorsHandler)
  .route('/', freeBusyHandler)
  .route('/', usersHandler)

export default app
