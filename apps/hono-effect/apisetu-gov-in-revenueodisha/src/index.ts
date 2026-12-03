import { Hono } from 'hono'
import { rdcerHandler, ror1bHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rdcerHandler).route('/', ror1bHandler)

export default app
