import { Hono } from 'hono'
import { aiHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', aiHandler)

export default app
