import { Hono } from 'hono'
import { rootHandler, healthHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', healthHandler).route('/', v1Handler)

export default app
