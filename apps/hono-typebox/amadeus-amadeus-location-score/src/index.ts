import { Hono } from 'hono'
import { locationHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', locationHandler)

export default app
