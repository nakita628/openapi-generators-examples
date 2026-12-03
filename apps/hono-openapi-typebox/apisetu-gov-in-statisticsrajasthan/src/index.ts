import { Hono } from 'hono'
import { btcerHandler, dtcerHandler, rmcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', btcerHandler).route('/', dtcerHandler).route('/', rmcerHandler)

export default app
