import { Hono } from 'hono'
import { otcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', otcerHandler)

export default app
