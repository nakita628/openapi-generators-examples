import { Hono } from 'hono'
import { _11Handler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _11Handler).route('/', v1Handler)

export default app
