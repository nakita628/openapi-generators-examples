import { Hono } from 'hono'
import { apiHandler, pluginsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', pluginsHandler)

export default app
