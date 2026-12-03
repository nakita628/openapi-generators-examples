import { Hono } from 'hono'
import { formatHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', formatHandler)

export default app
