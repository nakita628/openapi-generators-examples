import { Hono } from 'hono'
import { cripcHandler, hlipcHandler, twipcHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cripcHandler).route('/', hlipcHandler).route('/', twipcHandler)

export default app
