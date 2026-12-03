import { Hono } from 'hono'
import { bHandler, channelsHandler, projectsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', bHandler).route('/', channelsHandler).route('/', projectsHandler)

export default app
