import { Hono } from 'hono'
import { accountHandler, jobsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountHandler).route('/', jobsHandler)

export default app
