import { Hono } from 'hono'
import { pvcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pvcerHandler)

export default app
