import { Hono } from 'hono'
import { nncerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', nncerHandler)

export default app
