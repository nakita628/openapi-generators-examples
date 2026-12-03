import { Hono } from 'hono'
import {
  conversationsHandler,
  rtcHandler,
  spacesHandler,
  telephonyHandler,
  usersHandler,
  webhooksHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', conversationsHandler)
  .route('/', rtcHandler)
  .route('/', spacesHandler)
  .route('/', telephonyHandler)
  .route('/', usersHandler)
  .route('/', webhooksHandler)

export default app
