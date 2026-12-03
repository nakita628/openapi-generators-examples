import { Hono } from 'hono'
import { ndcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ndcerHandler)

export default app
