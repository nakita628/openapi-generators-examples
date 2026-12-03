import { Hono } from 'hono'
import { v1Handler, v2Handler, v3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1Handler).route('/', v2Handler).route('/', v3Handler)

export default app
