import { Hono } from 'hono'
import { actionHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', actionHandler)

export default app
