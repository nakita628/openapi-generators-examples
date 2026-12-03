import { Hono } from 'hono'
import { streamsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', streamsHandler)

export default app
