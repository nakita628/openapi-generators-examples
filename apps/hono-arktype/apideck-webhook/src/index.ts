import { Hono } from 'hono'
import { webhookHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', webhookHandler)

export default app
