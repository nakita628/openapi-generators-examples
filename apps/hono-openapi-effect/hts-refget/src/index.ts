import { Hono } from 'hono'
import { sequenceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sequenceHandler)

export default app
