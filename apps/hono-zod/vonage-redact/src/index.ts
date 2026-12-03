import { Hono } from 'hono'
import { transactionHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', transactionHandler)

export default app
