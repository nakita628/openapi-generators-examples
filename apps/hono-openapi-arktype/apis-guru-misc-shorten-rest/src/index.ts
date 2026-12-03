import { Hono } from 'hono'
import { aliasesHandler, clicksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', aliasesHandler).route('/', clicksHandler)

export default app
