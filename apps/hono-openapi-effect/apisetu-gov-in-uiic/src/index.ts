import { Hono } from 'hono'
import { cripcHandler, twipcHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cripcHandler).route('/', twipcHandler)

export default app
