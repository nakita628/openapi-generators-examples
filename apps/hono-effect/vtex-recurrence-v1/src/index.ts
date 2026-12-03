import { Hono } from 'hono'
import { subscriptionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', subscriptionsHandler)

export default app
