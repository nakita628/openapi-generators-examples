import { Hono } from 'hono'
import { accountHandler, numberHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', accountHandler).route('/', numberHandler)

export default app
