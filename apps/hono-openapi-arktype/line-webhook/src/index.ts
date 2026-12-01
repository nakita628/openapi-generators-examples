import { Hono } from 'hono'
import { callbackHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', callbackHandler)

export default app
