import { Hono } from 'hono'
import { usersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', usersHandler)

export default app
