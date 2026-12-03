import { Hono } from 'hono'
import { _20200801Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20200801Handler)

export default app
