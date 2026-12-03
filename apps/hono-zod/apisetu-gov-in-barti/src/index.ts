import { Hono } from 'hono'
import { cvcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cvcerHandler)

export default app
