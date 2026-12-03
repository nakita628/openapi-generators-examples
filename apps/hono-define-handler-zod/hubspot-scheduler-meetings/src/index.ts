import { Hono } from 'hono'
import { schedulerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', schedulerHandler)

export default app
