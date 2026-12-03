import { Hono } from 'hono'
import { rootHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', v1Handler)

export default app
