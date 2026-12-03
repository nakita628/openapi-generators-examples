import { Hono } from 'hono'
import { projectNameHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', projectNameHandler)

export default app
