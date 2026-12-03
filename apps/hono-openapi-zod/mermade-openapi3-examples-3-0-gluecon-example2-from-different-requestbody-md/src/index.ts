import { Hono } from 'hono'
import { opinionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', opinionsHandler)

export default app
