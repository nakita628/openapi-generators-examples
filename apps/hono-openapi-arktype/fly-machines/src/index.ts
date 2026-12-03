import { Hono } from 'hono'
import { appsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', appsHandler)

export default app
