import { Hono } from 'hono'
import { _20Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20Handler)

export default app
