import { Hono } from 'hono'
import { govidHandler, phcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', govidHandler).route('/', phcerHandler)

export default app
