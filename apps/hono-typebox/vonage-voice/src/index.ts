import { Hono } from 'hono'
import { rootHandler, uuidHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', uuidHandler)

export default app
