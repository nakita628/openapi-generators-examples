import { Hono } from 'hono'
import { jb2008Handler, nrlmsise00Handler, wamIpeHandler } from './handlers'

const app = new Hono()

export const api = app
  .route('/', jb2008Handler)
  .route('/', nrlmsise00Handler)
  .route('/', wamIpeHandler)

export default app
