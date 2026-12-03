import { Hono } from 'hono'
import { travelHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', travelHandler)

export default app
