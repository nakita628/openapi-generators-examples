import { Hono } from 'hono'
import { utilityHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', utilityHandler)

export default app
