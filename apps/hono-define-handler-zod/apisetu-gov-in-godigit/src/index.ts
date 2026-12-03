import { Hono } from 'hono'
import { cripcHandler, cvipcHandler, twipcHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cripcHandler).route('/', cvipcHandler).route('/', twipcHandler)

export default app
