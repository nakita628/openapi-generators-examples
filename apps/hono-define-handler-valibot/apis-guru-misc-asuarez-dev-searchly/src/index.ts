import { Hono } from 'hono'
import { similarityHandler, songHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', similarityHandler).route('/', songHandler)

export default app
