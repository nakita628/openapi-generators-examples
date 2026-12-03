import { Hono } from 'hono'
import { sqlHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sqlHandler)

export default app
