import { Hono } from 'hono'
import { countryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', countryHandler)

export default app
