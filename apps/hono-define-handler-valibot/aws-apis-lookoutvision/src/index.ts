import { Hono } from 'hono'
import { _20201120Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20201120Handler)

export default app
