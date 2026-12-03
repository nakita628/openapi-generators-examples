import { Hono } from 'hono'
import { apiHandler, webhookExampleHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', webhookExampleHandler)

export default app
