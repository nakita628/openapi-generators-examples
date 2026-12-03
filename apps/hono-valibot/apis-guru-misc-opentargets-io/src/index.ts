import { Hono } from 'hono'
import { platformHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', platformHandler)

export default app
