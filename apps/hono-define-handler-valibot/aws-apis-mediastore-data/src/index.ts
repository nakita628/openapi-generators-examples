import { Hono } from 'hono'
import { rootHandler, pathHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', pathHandler)

export default app
