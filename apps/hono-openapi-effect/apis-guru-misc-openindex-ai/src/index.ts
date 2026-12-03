import { Hono } from 'hono'
import { queryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', queryHandler)

export default app
