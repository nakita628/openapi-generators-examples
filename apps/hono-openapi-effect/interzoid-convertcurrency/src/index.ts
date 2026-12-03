import { Hono } from 'hono'
import { convertcurrencyHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', convertcurrencyHandler)

export default app
