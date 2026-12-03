import { Hono } from 'hono'
import { automationHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', automationHandler)

export default app
