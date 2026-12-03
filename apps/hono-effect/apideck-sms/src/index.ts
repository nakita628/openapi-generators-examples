import { Hono } from 'hono'
import { smsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', smsHandler)

export default app
