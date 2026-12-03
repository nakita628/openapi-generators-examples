import { Hono } from 'hono'
import { vHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', vHandler)

export default app
