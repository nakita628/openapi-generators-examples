import { Hono } from 'hono'
import { crmHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', crmHandler)

export default app
