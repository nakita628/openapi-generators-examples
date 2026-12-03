import { Hono } from 'hono'
import { recordsHandler, recordsFormatHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', recordsHandler).route('/', recordsFormatHandler)

export default app
