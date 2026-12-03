import { Hono } from 'hono'
import { discoveryHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', discoveryHandler)

export default app
