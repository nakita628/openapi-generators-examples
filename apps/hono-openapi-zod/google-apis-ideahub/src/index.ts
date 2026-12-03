import { Hono } from 'hono'
import { v1alphaHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1alphaHandler)

export default app
