import { Hono } from 'hono'
import { _20150101Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20150101Handler)

export default app
