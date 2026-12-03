import { Hono } from 'hono'
import { v10Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v10Handler)

export default app
