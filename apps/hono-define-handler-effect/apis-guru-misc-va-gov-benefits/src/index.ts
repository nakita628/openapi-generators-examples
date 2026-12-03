import { Hono } from 'hono'
import { pathHandler, uploadsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pathHandler).route('/', uploadsHandler)

export default app
