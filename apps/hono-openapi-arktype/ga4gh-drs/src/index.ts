import { Hono } from 'hono'
import { objectsHandler, serviceInfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', objectsHandler).route('/', serviceInfoHandler)

export default app
