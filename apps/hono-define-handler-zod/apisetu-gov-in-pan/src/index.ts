import { Hono } from 'hono'
import { pancrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pancrHandler)

export default app
