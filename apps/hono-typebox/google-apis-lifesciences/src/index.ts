import { Hono } from 'hono'
import { v2betaHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v2betaHandler)

export default app
