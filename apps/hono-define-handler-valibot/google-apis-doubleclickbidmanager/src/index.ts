import { Hono } from 'hono'
import { queriesHandler, queryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', queriesHandler).route('/', queryHandler)

export default app
