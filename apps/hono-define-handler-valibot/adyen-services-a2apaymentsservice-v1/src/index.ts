import { Hono } from 'hono'
import { idealHandler, paymentsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', idealHandler).route('/', paymentsHandler)

export default app
