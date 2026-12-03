import { Hono } from 'hono'
import { ratcrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ratcrHandler)

export default app
