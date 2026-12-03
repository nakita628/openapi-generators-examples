import { Hono } from 'hono'
import { apiHandler, configHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', configHandler)

export default app
