import { Hono } from 'hono'
import { dpicrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dpicrHandler)

export default app
