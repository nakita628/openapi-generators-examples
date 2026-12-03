import { Hono } from 'hono'
import { restHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', restHandler)

export default app
