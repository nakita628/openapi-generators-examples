import { Hono } from 'hono'
import { paymentsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', paymentsHandler)

export default app
