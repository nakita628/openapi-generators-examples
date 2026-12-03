import { Hono } from 'hono'
import { pricingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pricingHandler)

export default app
