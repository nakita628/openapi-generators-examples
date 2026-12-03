import { Hono } from 'hono'
import { ocrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ocrHandler)

export default app
