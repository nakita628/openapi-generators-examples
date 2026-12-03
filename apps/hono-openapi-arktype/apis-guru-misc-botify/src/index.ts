import { Hono } from 'hono'
import { analysesHandler, projectsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', analysesHandler).route('/', projectsHandler)

export default app
