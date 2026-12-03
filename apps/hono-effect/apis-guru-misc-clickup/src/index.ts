import { Hono } from 'hono'
import { questionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', questionsHandler)

export default app
