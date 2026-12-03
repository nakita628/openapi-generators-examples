import { Hono } from 'hono'
import { projectsHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', projectsHandler).route('/', tagsHandler)

export default app
