import { Hono } from 'hono'
import { contentHandler, contentJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', contentHandler).route('/', contentJsonHandler)

export default app
