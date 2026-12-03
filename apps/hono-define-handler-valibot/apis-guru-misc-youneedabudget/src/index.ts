import { Hono } from 'hono'
import { budgetsHandler, userHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', budgetsHandler).route('/', userHandler)

export default app
