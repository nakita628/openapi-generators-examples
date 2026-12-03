import { Hono } from 'hono'
import { tasksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', tasksHandler)

export default app
