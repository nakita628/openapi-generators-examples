import { Hono } from 'hono'
import { usHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', usHandler)

export default app
