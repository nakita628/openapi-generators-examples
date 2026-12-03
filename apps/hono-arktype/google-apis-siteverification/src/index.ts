import { Hono } from 'hono'
import { tokenHandler, webResourceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', tokenHandler).route('/', webResourceHandler)

export default app
