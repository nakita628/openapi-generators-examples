import { Hono } from 'hono'
import { sscerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sscerHandler)

export default app
