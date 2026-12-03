import { Hono } from 'hono'
import { rateLimitHandler, userRateLimitHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rateLimitHandler).route('/', userRateLimitHandler)

export default app
