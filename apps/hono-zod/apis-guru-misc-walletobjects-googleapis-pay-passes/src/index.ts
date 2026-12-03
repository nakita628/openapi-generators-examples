import { Hono } from 'hono'
import { walletobjectsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', walletobjectsHandler)

export default app
