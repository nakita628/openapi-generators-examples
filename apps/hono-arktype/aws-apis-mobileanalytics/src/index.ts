import { Hono } from 'hono'
import { _20140605Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20140605Handler)

export default app
