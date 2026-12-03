import { Hono } from 'hono'
import { latestHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', latestHandler)

export default app
