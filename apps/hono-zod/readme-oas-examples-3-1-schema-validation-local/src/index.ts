import { Hono } from 'hono'
import { anythingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', anythingHandler)

export default app
