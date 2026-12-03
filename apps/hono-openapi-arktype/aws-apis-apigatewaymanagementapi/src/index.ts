import { Hono } from 'hono'
import { connectionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', connectionsHandler)

export default app
