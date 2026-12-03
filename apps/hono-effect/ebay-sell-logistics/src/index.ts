import { Hono } from 'hono'
import { shipmentHandler, shippingQuoteHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', shipmentHandler).route('/', shippingQuoteHandler)

export default app
