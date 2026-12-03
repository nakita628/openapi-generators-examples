import { Hono } from 'hono'
import { formHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', formHandler)

export default app
