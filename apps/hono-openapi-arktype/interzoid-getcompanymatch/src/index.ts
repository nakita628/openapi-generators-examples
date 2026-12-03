import { Hono } from 'hono'
import { getcompanymatchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getcompanymatchHandler)

export default app
