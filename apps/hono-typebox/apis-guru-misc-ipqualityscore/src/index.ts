import { Hono } from 'hono'
import { jsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', jsonHandler)

export default app
