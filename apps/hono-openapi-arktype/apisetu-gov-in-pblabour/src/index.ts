import { Hono } from 'hono'
import { alsfcHandler, clcerHandler, srcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', alsfcHandler).route('/', clcerHandler).route('/', srcerHandler)

export default app
