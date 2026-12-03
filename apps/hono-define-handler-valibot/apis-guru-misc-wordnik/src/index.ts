import { Hono } from 'hono'
import { wordJsonHandler, wordsJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', wordJsonHandler).route('/', wordsJsonHandler)

export default app
