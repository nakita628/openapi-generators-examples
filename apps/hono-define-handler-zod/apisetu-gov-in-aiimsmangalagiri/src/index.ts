import { Hono } from 'hono'
import { labrpHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', labrpHandler)

export default app
