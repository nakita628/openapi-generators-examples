import { Hono } from 'hono'
import { pushV1PusherServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pushV1PusherServiceHandler)

export default app
