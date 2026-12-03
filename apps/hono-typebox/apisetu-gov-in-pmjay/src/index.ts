import { Hono } from 'hono'
import { pmjayHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pmjayHandler)

export default app
