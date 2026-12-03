import { Hono } from 'hono'
import { locationsHandler, projectsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', locationsHandler).route('/', projectsHandler)

export default app
