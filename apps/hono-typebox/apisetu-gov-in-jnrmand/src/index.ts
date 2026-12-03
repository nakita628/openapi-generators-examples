import { Hono } from 'hono'
import { trcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', trcerHandler)

export default app
