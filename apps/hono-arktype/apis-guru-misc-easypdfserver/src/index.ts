import { Hono } from 'hono'
import { makePdfHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', makePdfHandler)

export default app
