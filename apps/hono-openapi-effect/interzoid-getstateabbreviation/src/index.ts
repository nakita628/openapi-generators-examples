import { Hono } from 'hono'
import { getstateabbreviationHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getstateabbreviationHandler)

export default app
