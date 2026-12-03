import { Hono } from 'hono'
import { connectorHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', connectorHandler)

export default app
