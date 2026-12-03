import { Hono } from 'hono'
import { metaHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', metaHandler)

export default app
