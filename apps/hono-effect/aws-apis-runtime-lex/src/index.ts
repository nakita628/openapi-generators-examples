import { Hono } from 'hono'
import { botHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', botHandler)

export default app
