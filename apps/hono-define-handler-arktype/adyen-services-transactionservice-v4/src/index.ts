import { Hono } from 'hono'
import { disputesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', disputesHandler)

export default app
