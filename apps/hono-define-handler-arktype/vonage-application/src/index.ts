import { Hono } from 'hono'
import { rootHandler, appIdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', appIdHandler)

export default app
