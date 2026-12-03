import { Hono } from 'hono'
import { ordersHandler, v2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', ordersHandler).route('/', v2Handler)

export default app
