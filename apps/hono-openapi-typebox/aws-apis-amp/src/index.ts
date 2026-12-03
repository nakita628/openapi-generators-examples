import { Hono } from 'hono'
import { tagsHandler, workspacesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', tagsHandler).route('/', workspacesHandler)

export default app
