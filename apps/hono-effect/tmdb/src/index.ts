import { Hono } from 'hono'
import { _3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _3Handler)

export default app
