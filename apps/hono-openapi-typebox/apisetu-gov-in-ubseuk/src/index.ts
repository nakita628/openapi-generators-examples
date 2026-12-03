import { Hono } from 'hono'
import { hscerHandler, hsmgrHandler, sscerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hscerHandler).route('/', hsmgrHandler).route('/', sscerHandler)

export default app
