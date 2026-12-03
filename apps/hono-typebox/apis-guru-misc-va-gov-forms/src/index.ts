import { Hono } from 'hono'
import { formsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', formsHandler)

export default app
