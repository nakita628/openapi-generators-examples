import { Hono } from 'hono'
import { analyticsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', analyticsHandler)

export default app
