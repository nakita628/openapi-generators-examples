import { Hono } from 'hono'
import { sslcrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sslcrHandler)

export default app
