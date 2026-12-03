import { Hono } from 'hono'
import { exudeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', exudeHandler)

export default app
