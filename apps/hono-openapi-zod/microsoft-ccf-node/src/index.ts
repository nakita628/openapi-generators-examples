import { Hono } from 'hono'
import { nodeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', nodeHandler)

export default app
