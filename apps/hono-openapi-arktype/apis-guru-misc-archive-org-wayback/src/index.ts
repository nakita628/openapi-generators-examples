import { Hono } from 'hono'
import { waybackHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', waybackHandler)

export default app
