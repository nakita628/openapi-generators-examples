import { Hono } from 'hono'
import { rootHandler, idHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', idHandler)

export default app
