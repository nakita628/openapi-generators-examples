import { Hono } from 'hono'
import { apiHandler, sapiHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', sapiHandler)

export default app
