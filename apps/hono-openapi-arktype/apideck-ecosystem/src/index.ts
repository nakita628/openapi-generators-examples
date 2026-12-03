import { Hono } from 'hono'
import { ecosystemsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ecosystemsHandler)

export default app
