import { Hono } from 'hono'
import { ofrepHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ofrepHandler)

export default app
