import { Hono } from 'hono'
import { netHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', netHandler)

export default app
