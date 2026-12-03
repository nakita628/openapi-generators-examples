import { Hono } from 'hono'
import { vochseHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', vochseHandler)

export default app
