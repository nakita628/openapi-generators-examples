import { Hono } from 'hono'
import { amzHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', amzHandler)

export default app
