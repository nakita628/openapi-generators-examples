import { Hono } from 'hono'
import { requestHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', requestHandler)

export default app
