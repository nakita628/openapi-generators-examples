import { Hono } from 'hono'
import { podocHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', podocHandler)

export default app
