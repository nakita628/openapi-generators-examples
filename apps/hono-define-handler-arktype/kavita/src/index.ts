import { Hono } from 'hono'
import { apiHandler, koboHandler, oidcHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', koboHandler).route('/', oidcHandler)

export default app
