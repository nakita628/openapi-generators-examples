import { Hono } from 'hono'
import { seldonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', seldonHandler)

export default app
