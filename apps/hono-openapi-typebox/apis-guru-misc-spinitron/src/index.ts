import { Hono } from 'hono'
import { personasHandler, playlistsHandler, showsHandler, spinsHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', personasHandler)
  .route('/', playlistsHandler)
  .route('/', showsHandler)
  .route('/', spinsHandler)

export default app
