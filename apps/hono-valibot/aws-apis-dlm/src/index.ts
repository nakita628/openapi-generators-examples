import { Hono } from 'hono'
import { policiesHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', policiesHandler).route('/', tagsHandler)

export default app
