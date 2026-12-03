import { Hono } from 'hono'
import { pecerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pecerHandler)

export default app
