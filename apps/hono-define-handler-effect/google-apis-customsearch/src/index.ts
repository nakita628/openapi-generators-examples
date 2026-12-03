import { Hono } from 'hono'
import { customsearchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', customsearchHandler)

export default app
