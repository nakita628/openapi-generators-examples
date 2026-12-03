import { Hono } from 'hono'
import { v4Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v4Handler)

export default app
