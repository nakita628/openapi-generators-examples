import { Hono } from 'hono'
import { apiHandler, priceSheetHandler, pubHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', priceSheetHandler).route('/', pubHandler)

export default app
