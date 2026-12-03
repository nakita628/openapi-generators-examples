import { Hono } from 'hono'
import { prodHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', prodHandler)

export default app
