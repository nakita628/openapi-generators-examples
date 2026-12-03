import { Hono } from 'hono'
import { getcitymatchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getcitymatchHandler)

export default app
