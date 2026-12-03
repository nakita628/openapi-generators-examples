import { Hono } from 'hono'
import { assetsHandler, renderHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', assetsHandler).route('/', renderHandler)

export default app
