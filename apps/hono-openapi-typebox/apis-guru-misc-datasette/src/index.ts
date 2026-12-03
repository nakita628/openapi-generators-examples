import { Hono } from 'hono'
import { contentJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', contentJsonHandler)

export default app
