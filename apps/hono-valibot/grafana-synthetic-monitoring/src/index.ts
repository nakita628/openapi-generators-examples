import { Hono } from 'hono'
import { secretsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', secretsHandler)

export default app
