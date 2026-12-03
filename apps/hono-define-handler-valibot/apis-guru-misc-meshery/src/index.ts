import { Hono } from 'hono'
import { apiHandler, providerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', providerHandler)

export default app
