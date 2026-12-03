import { Hono } from 'hono'
import { postHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', postHandler)

export default app
