import { Hono } from 'hono'
import { petHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', petHandler)

export default app
