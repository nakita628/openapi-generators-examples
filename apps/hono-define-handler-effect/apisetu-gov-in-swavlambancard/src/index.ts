import { Hono } from 'hono'
import { dpicrHandler, govidHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dpicrHandler).route('/', govidHandler)

export default app
