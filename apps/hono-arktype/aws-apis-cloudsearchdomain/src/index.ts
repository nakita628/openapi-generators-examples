import { Hono } from 'hono'
import { _20130101Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20130101Handler)

export default app
