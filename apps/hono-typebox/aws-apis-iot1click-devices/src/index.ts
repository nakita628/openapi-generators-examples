import { Hono } from 'hono'
import { claimsHandler, devicesHandler, tagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', claimsHandler).route('/', devicesHandler).route('/', tagsHandler)

export default app
