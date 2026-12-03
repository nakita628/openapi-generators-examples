import { Hono } from 'hono'
import { mimicHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mimicHandler)

export default app
