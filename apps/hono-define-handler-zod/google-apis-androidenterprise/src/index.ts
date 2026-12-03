import { Hono } from 'hono'
import { androidenterpriseHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', androidenterpriseHandler)

export default app
