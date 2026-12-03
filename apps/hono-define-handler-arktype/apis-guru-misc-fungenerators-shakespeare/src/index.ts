import { Hono } from 'hono'
import { shakespeareHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', shakespeareHandler)

export default app
