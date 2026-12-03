import { Hono } from 'hono'
import { anythingHandler, statusHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', anythingHandler).route('/', statusHandler)

export default app
