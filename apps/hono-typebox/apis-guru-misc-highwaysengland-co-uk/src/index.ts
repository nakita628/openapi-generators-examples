import { Hono } from 'hono'
import { vversionHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', vversionHandler)

export default app
