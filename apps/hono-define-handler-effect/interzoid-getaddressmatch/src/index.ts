import { Hono } from 'hono'
import { getaddressmatchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getaddressmatchHandler)

export default app
