import { Hono } from 'hono'
import { appHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', appHandler)

export default app
