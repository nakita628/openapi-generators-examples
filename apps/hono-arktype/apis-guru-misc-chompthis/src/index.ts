import { Hono } from 'hono'
import { foodHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', foodHandler)

export default app
