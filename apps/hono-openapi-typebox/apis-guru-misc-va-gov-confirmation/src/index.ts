import { Hono } from 'hono'
import { statusHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', statusHandler)

export default app
