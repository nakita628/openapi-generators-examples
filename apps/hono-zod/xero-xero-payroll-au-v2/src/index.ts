import { Hono } from 'hono'
import { timesheetsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', timesheetsHandler)

export default app
