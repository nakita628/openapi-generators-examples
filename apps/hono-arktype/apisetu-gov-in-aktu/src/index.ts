import { Hono } from 'hono'
import { dgcerHandler, dgmstHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dgcerHandler).route('/', dgmstHandler)

export default app
