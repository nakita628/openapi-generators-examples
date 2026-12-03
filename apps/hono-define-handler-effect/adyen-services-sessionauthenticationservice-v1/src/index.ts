import { Hono } from 'hono'
import { sessionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sessionsHandler)

export default app
