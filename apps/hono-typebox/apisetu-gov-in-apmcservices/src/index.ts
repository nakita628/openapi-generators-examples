import { Hono } from 'hono'
import { apmclHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apmclHandler)

export default app
