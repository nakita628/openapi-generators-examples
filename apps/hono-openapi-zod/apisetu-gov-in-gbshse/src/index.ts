import { Hono } from 'hono'
import { hscerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hscerHandler)

export default app
