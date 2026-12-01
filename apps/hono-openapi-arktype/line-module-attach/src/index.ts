import { Hono } from 'hono'
import { moduleHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', moduleHandler)

export default app
