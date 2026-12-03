import { Hono } from 'hono'
import { pdfHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pdfHandler)

export default app
