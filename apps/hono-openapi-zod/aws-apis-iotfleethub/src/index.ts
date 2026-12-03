import { Hono } from 'hono'
import { applicationsHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', applicationsHandler).route('/', tagsHandler)

export default app
