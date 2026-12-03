import { Hono } from 'hono'
import { environmentHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', environmentHandler).route('/', tagsHandler)

export default app
