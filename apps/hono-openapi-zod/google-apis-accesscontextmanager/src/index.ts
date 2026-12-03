import { Hono } from 'hono'
import { v1betaHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1betaHandler)

export default app
