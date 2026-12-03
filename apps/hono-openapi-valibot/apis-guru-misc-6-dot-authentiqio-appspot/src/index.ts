import { Hono } from 'hono'
import { keyHandler, loginHandler, scopeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', keyHandler).route('/', loginHandler).route('/', scopeHandler)

export default app
