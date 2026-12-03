import { Hono } from 'hono'
import { indexPhpHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', indexPhpHandler)

export default app
