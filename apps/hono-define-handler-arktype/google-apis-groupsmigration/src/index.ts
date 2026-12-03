import { Hono } from 'hono'
import { groupsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', groupsHandler)

export default app
