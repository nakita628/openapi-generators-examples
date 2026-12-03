import { Hono } from 'hono'
import { merchantsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', merchantsHandler)

export default app
