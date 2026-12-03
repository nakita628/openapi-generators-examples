import { Hono } from 'hono'
import { apiKeyHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiKeyHandler)

export default app
