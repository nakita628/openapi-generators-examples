import { Hono } from 'hono'
import { tenantIdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', tenantIdHandler)

export default app
