import { Hono } from 'hono'
import { authHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', authHandler)

export default app
