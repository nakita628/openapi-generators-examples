import { Hono } from 'hono'
import { binHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', binHandler)

export default app
