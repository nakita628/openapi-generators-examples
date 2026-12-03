import { Hono } from 'hono'
import { consumerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', consumerHandler)

export default app
