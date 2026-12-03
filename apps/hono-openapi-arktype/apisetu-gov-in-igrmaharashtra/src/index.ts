import { Hono } from 'hono'
import { llcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', llcerHandler)

export default app
