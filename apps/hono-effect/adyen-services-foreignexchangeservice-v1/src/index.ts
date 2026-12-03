import { Hono } from 'hono'
import { ratesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ratesHandler)

export default app
