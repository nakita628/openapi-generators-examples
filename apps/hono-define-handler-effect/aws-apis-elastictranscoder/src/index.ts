import { Hono } from 'hono'
import { _20120925Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20120925Handler)

export default app
