import { Hono } from 'hono'
import { publishHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', publishHandler)

export default app
