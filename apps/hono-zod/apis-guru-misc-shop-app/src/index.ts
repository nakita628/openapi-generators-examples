import { Hono } from 'hono'
import { openaiHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', openaiHandler)

export default app
