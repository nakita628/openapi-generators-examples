import { Hono } from 'hono'
import { ordersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ordersHandler)

export default app
