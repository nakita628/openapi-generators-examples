import { Hono } from 'hono'
import { proxyHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', proxyHandler)

export default app
