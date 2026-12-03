import { Hono } from 'hono'
import { v2Handler, v3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v2Handler).route('/', v3Handler)

export default app
