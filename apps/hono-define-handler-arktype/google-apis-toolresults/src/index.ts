import { Hono } from 'hono'
import { toolresultsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', toolresultsHandler)

export default app
