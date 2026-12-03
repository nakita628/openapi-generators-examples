import { Hono } from 'hono'
import { gmailHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', gmailHandler)

export default app
