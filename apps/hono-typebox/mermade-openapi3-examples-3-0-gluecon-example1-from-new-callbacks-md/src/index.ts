import { Hono } from 'hono'
import { subscribeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', subscribeHandler)

export default app
