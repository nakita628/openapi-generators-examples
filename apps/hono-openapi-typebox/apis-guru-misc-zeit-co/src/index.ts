import { Hono } from 'hono'
import { v1Handler, v4Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1Handler).route('/', v4Handler)

export default app
