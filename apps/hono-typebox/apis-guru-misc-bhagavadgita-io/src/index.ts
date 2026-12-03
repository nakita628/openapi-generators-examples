import { Hono } from 'hono'
import { apiHandler, authHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', authHandler)

export default app
