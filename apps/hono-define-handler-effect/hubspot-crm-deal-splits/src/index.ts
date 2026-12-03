import { Hono } from 'hono'
import { dealSplitsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dealSplitsHandler)

export default app
