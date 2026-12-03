import { Hono } from 'hono'
import { versionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', versionsHandler)

export default app
