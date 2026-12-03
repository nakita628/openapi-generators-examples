import { Hono } from 'hono'
import { checkSpellingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', checkSpellingHandler)

export default app
