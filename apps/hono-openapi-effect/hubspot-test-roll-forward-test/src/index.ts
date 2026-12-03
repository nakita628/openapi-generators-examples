import { Hono } from 'hono'
import { publicHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', publicHandler)

export default app
