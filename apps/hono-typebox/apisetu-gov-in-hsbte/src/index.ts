import { Hono } from 'hono'
import { dgmstHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dgmstHandler)

export default app
