import { Hono } from 'hono'
import { routingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', routingHandler)

export default app
