import { Hono } from 'hono'
import { etcerHandler, govidHandler, sicerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', etcerHandler).route('/', govidHandler).route('/', sicerHandler)

export default app
