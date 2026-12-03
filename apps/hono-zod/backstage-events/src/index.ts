import { Hono } from 'hono'
import { busHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', busHandler)

export default app
