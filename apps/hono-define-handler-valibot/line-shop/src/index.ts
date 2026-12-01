import { Hono } from 'hono'
import { shopHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', shopHandler)

export default app
