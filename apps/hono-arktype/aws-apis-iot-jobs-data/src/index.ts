import { Hono } from 'hono'
import { thingsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', thingsHandler)

export default app
