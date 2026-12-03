import { Hono } from 'hono'
import { messagesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', messagesHandler)

export default app
