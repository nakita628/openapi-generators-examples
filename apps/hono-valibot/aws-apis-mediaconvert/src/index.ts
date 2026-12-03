import { Hono } from 'hono'
import { _20170829Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20170829Handler)

export default app
