import { Hono } from 'hono'
import { factHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', factHandler)

export default app
