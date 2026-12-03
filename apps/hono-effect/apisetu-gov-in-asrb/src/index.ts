import { Hono } from 'hono'
import { mrcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mrcerHandler)

export default app
