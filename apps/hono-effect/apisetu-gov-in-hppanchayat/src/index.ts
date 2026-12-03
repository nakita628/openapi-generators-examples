import { Hono } from 'hono'
import { fmcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', fmcerHandler)

export default app
