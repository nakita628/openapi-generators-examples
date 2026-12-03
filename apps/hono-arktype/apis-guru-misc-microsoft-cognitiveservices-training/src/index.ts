import { Hono } from 'hono'
import { domainsHandler, projectsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', domainsHandler).route('/', projectsHandler)

export default app
