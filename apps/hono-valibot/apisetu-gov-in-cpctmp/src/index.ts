import { Hono } from 'hono'
import { skmstHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', skmstHandler)

export default app
