import { Hono } from 'hono'
import { sitesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sitesHandler)

export default app
