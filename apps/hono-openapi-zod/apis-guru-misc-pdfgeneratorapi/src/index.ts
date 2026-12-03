import { Hono } from 'hono'
import { templatesHandler, workspacesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', templatesHandler).route('/', workspacesHandler)

export default app
