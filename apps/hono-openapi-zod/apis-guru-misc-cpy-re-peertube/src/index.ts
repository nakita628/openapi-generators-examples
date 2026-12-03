import { Hono } from 'hono'
import { apiHandler, feedsHandler, staticHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', feedsHandler).route('/', staticHandler)

export default app
