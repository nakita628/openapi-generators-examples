import { Hono } from 'hono'
import { accountsHandler, appsHandler, meHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountsHandler).route('/', appsHandler).route('/', meHandler)

export default app
