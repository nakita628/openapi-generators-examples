import { Hono } from 'hono'
import { apiHandler, checkoutHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', checkoutHandler)

export default app
