import { Hono } from 'hono'
import { chartHandler, qrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', chartHandler).route('/', qrHandler)

export default app
