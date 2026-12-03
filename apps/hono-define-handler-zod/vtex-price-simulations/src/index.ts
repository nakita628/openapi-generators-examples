import { Hono } from 'hono'
import { sessionsHandler, vHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sessionsHandler).route('/', vHandler)

export default app
