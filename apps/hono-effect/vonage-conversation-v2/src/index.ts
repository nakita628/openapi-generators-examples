import { Hono } from 'hono'
import { conversationsHandler, usersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', conversationsHandler).route('/', usersHandler)

export default app
