import { Hono } from 'hono'
import { authHandler, scrobbleHandler, userHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', authHandler).route('/', scrobbleHandler).route('/', userHandler)

export default app
