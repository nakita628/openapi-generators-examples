import { Hono } from 'hono'
import { nameHandler, searchJsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', nameHandler).route('/', searchJsonHandler)

export default app
