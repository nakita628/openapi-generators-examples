import { Hono } from 'hono'
import { tdcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', tdcerHandler)

export default app
