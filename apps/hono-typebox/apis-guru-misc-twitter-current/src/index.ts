import { Hono } from 'hono'
import { _2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _2Handler)

export default app
