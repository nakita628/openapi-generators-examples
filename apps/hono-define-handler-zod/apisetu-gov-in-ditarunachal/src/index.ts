import { Hono } from 'hono'
import { ilpmtHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ilpmtHandler)

export default app
