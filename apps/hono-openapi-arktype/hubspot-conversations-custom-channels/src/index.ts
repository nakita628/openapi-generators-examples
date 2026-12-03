import { Hono } from 'hono'
import { conversationsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', conversationsHandler)

export default app
