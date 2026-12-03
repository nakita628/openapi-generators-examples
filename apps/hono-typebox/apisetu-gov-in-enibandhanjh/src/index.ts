import { Hono } from 'hono'
import { rdcerHandler, regriiHandler, rmcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rdcerHandler).route('/', regriiHandler).route('/', rmcerHandler)

export default app
