import { Hono } from 'hono'
import { accountIdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountIdHandler)

export default app
