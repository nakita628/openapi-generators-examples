import { Hono } from 'hono'
import { docsHandler, v1Handler, v2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', docsHandler).route('/', v1Handler).route('/', v2Handler)

export default app
