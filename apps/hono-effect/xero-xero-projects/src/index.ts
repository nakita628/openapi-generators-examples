import { Hono } from 'hono'
import { projectsHandler, projectsUsersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', projectsHandler).route('/', projectsUsersHandler)

export default app
