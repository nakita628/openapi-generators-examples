import { Hono } from 'hono'
import { wellKnownHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', wellKnownHandler)

export default app
