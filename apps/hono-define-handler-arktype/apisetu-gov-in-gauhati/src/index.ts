import { Hono } from 'hono'
import { socerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', socerHandler)

export default app
