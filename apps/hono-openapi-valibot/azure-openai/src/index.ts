import { Hono } from 'hono'
import { deploymentsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', deploymentsHandler)

export default app
