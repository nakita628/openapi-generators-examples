import { Hono } from 'hono'
import { nbcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', nbcerHandler)

export default app
