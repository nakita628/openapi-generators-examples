import { Hono } from 'hono'
import { amazonclouddirectoryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', amazonclouddirectoryHandler)

export default app
