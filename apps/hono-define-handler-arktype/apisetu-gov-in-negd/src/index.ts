import { Hono } from 'hono'
import { govidHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', govidHandler)

export default app
