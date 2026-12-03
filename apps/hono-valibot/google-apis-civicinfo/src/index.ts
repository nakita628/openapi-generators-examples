import { Hono } from 'hono'
import { civicinfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', civicinfoHandler)

export default app
