import { Hono } from 'hono'
import { atsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', atsHandler)

export default app
