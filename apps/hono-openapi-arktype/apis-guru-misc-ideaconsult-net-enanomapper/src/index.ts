import { Hono } from 'hono'
import { enmHandler, selectHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', enmHandler).route('/', selectHandler)

export default app
