import { Hono } from 'hono'
import { hpcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hpcerHandler)

export default app
