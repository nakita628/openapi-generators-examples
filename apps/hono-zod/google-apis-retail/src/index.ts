import { Hono } from 'hono'
import { v2alphaHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v2alphaHandler)

export default app
