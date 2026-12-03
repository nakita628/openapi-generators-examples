import { Hono } from 'hono'
import { getMediaHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getMediaHandler)

export default app
