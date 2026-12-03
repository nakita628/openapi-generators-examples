import { Hono } from 'hono'
import { v0Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v0Handler)

export default app
