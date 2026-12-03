import { Hono } from 'hono'
import { btcerHandler, dtcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', btcerHandler).route('/', dtcerHandler)

export default app
