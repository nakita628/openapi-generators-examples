import { Hono } from 'hono'
import { rootHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler)

export default app
