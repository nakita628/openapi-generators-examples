import { Hono } from 'hono'
import { translateHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', translateHandler)

export default app
