import { Hono } from 'hono'
import { _20200531Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20200531Handler)

export default app
