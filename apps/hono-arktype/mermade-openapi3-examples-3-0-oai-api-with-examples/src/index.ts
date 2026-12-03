import { Hono } from 'hono'
import { rootHandler, v2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', rootHandler).route('/', v2Handler)

export default app
