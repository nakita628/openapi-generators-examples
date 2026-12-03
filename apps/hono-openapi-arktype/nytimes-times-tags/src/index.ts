import { Hono } from 'hono'
import { timestagsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', timestagsHandler)

export default app
