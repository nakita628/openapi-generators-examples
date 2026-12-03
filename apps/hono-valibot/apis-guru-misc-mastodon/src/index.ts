import { Hono } from 'hono'
import { apiHandler, oauthHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', oauthHandler)

export default app
