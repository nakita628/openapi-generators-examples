import { Hono } from 'hono'
import { dgcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dgcerHandler)

export default app
