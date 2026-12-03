import { Hono } from 'hono'
import { getglobaltimeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getglobaltimeHandler)

export default app
