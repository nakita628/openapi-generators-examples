import { Hono } from 'hono'
import { hrisHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hrisHandler)

export default app
