import { Hono } from 'hono'
import { oauthHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', oauthHandler)

export default app
