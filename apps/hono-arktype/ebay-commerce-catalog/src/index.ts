import { Hono } from 'hono'
import { productHandler, productSummaryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', productHandler).route('/', productSummaryHandler)

export default app
