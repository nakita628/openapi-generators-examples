import { Hono } from 'hono'
import { cncerHandler, mutanHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cncerHandler).route('/', mutanHandler)

export default app
