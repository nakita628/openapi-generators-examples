import { Hono } from 'hono'
import { customerSupportHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', customerSupportHandler)

export default app
