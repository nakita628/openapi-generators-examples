import { Hono } from 'hono'
import { bookingsHandler, hotelsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', bookingsHandler).route('/', hotelsHandler)

export default app
