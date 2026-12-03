import { Hono } from 'hono'
import { taxRatesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', taxRatesHandler)

export default app
