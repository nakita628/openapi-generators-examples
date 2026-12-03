import { Hono } from 'hono'
import { endpointsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', endpointsHandler)

export default app
