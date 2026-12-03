import { Hono } from 'hono'
import { posHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', posHandler)

export default app
