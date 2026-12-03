import { Hono } from 'hono'
import { accountHandler, accountsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountHandler).route('/', accountsHandler)

export default app
