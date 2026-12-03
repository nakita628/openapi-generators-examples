import { Hono } from 'hono'
import { accountInfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountInfoHandler)

export default app
