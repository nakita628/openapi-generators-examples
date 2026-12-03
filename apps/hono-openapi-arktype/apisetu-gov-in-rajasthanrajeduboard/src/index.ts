import { Hono } from 'hono'
import { hscerHandler, sscerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hscerHandler).route('/', sscerHandler)

export default app
