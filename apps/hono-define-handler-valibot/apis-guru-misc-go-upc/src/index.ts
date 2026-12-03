import { Hono } from 'hono'
import { codeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', codeHandler)

export default app
