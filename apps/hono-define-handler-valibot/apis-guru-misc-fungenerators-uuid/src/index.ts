import { Hono } from 'hono'
import { uuidHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', uuidHandler)

export default app
