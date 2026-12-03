import { Hono } from 'hono'
import { commerceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', commerceHandler)

export default app
