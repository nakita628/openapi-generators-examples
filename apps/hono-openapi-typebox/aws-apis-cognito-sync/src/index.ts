import { Hono } from 'hono'
import { identitypoolsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', identitypoolsHandler)

export default app
