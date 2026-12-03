import { Hono } from 'hono'
import { serviceInfoHandler, tasksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', serviceInfoHandler).route('/', tasksHandler)

export default app
