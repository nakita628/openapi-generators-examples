import { Hono } from 'hono'
import { healthHandler, readyHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', healthHandler).route('/', readyHandler).route('/', v1Handler)

export default app
