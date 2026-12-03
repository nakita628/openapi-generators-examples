import { Hono } from 'hono'
import { gcrHandler, trappedHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', gcrHandler).route('/', trappedHandler)

export default app
