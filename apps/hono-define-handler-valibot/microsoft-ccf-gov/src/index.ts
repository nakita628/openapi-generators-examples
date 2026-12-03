import { Hono } from 'hono'
import { govHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', govHandler)

export default app
