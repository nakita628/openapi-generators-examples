import { Hono } from 'hono'
import { licerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', licerHandler)

export default app
