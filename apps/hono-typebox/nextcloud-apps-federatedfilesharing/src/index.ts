import { Hono } from 'hono'
import { indexPhpHandler, ocsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', indexPhpHandler).route('/', ocsHandler)

export default app
