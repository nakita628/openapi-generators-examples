import { Hono } from 'hono'
import { yearHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', yearHandler)

export default app
