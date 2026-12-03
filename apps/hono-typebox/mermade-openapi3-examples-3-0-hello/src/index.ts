import { Hono } from 'hono'
import { helloHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', helloHandler)

export default app
