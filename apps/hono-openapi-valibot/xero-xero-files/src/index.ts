import { Hono } from 'hono'
import { associationsHandler, filesHandler, foldersHandler, inboxHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', associationsHandler)
  .route('/', filesHandler)
  .route('/', foldersHandler)
  .route('/', inboxHandler)

export default app
