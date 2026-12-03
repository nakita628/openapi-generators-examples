import { Hono } from 'hono'
import { aboutHandler, ecHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', aboutHandler).route('/', ecHandler)

export default app
