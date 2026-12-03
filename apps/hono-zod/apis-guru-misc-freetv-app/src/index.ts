import { Hono } from 'hono'
import { servicesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', servicesHandler)

export default app
