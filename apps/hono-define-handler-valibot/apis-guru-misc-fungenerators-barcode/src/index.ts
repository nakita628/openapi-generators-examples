import { Hono } from 'hono'
import { barcodeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', barcodeHandler)

export default app
