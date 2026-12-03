import { Hono } from 'hono'
import { getcountrystandardHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getcountrystandardHandler)

export default app
