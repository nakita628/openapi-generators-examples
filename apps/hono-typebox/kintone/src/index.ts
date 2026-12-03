import { Hono } from 'hono'
import { kHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', kHandler)

export default app
