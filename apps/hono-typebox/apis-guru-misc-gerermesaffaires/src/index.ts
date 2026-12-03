import { Hono } from 'hono'
import {
  boxHandler,
  businessGroupsHandler,
  hubHandler,
  menusHandler,
  profileHandler,
  registrationHandler,
  sessionHandler,
  spacesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', boxHandler)
  .route('/', businessGroupsHandler)
  .route('/', hubHandler)
  .route('/', menusHandler)
  .route('/', profileHandler)
  .route('/', registrationHandler)
  .route('/', sessionHandler)
  .route('/', spacesHandler)

export default app
