import { Hono } from 'hono'
import { govidHandler, mbcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', govidHandler).route('/', mbcerHandler)

export default app
