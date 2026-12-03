import { Hono } from 'hono'
import { ocsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ocsHandler)

export default app
