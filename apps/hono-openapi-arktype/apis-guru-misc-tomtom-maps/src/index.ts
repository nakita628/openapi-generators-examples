import { Hono } from 'hono'
import { mapHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mapHandler)

export default app
