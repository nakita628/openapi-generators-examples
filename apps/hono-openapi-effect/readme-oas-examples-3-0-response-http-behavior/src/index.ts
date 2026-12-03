import { Hono } from 'hono'
import { cacheHandler, statusHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cacheHandler).route('/', statusHandler)

export default app
