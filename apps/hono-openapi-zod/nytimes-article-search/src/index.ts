import { Hono } from 'hono'
import { articlesearchJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', articlesearchJsonHandler)

export default app
