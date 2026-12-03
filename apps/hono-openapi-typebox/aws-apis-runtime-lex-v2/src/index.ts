import { Hono } from 'hono'
import { botsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', botsHandler)

export default app
