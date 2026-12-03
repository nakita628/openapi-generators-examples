import { Hono } from 'hono'
import { crossBorderInvoicesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', crossBorderInvoicesHandler)

export default app
