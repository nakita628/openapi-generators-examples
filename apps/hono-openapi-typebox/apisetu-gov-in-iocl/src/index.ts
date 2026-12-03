import { Hono } from 'hono'
import { lpgsvHandler, lpgtvHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', lpgsvHandler).route('/', lpgtvHandler)

export default app
