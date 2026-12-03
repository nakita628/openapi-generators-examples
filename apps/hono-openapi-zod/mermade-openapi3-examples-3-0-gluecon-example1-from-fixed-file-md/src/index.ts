import { Hono } from 'hono'
import { filesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', filesHandler)

export default app
