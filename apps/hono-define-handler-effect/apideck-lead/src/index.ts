import { Hono } from 'hono'
import { leadHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', leadHandler)

export default app
