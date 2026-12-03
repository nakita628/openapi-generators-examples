import { Hono } from 'hono'
import { namesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', namesHandler)

export default app
