import { Hono } from 'hono'
import { accountingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountingHandler)

export default app
