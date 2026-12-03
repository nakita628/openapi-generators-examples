import { Hono } from 'hono'
import { getcountrymatchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getcountrymatchHandler)

export default app
