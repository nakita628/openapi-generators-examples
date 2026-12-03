import { Hono } from 'hono'
import { queuesHandler, statusHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', queuesHandler).route('/', statusHandler)

export default app
