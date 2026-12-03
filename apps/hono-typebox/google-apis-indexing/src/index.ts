import { Hono } from 'hono'
import { v3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v3Handler)

export default app
