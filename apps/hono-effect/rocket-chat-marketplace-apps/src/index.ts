import { Hono } from 'hono'
import { apiHandler, appHandler, appsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', appHandler).route('/', appsHandler)

export default app
