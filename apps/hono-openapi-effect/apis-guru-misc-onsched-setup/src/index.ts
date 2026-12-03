import { Hono } from 'hono'
import { setupHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', setupHandler)

export default app
