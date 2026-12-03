import { Hono } from 'hono'
import { eventsHandler, itemsHandler, usersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', eventsHandler).route('/', itemsHandler).route('/', usersHandler)

export default app
