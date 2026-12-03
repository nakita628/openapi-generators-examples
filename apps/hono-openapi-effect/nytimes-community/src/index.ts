import { Hono } from 'hono'
import { userContentHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', userContentHandler)

export default app
