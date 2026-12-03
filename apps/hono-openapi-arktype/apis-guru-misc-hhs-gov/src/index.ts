import { Hono } from 'hono'
import { resourcesHandler, resourcesJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', resourcesHandler).route('/', resourcesJsonHandler)

export default app
