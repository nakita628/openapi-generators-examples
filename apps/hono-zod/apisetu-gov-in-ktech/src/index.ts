import { Hono } from 'hono'
import { cocerHandler, rfcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cocerHandler).route('/', rfcerHandler)

export default app
