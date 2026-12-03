import { Hono } from 'hono'
import { segmentsHandler, sessionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', segmentsHandler).route('/', sessionsHandler)

export default app
