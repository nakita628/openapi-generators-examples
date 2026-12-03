import { Hono } from 'hono'
import { marketingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', marketingHandler)

export default app
