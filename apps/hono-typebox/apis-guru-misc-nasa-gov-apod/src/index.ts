import { Hono } from 'hono'
import { apodHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apodHandler)

export default app
