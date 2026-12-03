import { Hono } from 'hono'
import { pirateHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pirateHandler)

export default app
