import { Hono } from 'hono'
import { globalwinescoresHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', globalwinescoresHandler)

export default app
