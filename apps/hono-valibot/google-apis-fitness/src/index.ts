import { Hono } from 'hono'
import { userIdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', userIdHandler)

export default app
