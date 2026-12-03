import { Hono } from 'hono'
import { v1b3Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1b3Handler)

export default app
