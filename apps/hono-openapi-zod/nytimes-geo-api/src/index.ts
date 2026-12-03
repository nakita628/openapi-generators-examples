import { Hono } from 'hono'
import { queryJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', queryJsonHandler)

export default app
