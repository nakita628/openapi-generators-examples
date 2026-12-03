import { Hono } from 'hono'
import { templatesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', templatesHandler)

export default app
