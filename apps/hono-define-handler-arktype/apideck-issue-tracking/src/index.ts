import { Hono } from 'hono'
import { issueTrackingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', issueTrackingHandler)

export default app
