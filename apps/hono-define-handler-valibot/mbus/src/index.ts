import { Hono } from 'hono'
import { mbusHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mbusHandler)

export default app
