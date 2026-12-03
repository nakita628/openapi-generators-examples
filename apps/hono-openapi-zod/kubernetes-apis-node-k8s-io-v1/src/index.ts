import { Hono } from 'hono'
import { apisHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apisHandler)

export default app
