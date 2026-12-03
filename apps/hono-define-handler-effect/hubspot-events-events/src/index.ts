import { Hono } from 'hono'
import { eventsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', eventsHandler)

export default app
