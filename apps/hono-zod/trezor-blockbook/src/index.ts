import { Hono } from 'hono'
import { apiHandler, websocketHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', websocketHandler)

export default app
