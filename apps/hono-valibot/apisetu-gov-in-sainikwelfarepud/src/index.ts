import { Hono } from 'hono'
import { dpcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dpcerHandler)

export default app
