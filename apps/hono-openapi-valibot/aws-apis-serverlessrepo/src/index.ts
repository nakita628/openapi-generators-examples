import { Hono } from 'hono'
import { applicationsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', applicationsHandler)

export default app
