import { Hono } from 'hono'
import { skcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', skcerHandler)

export default app
