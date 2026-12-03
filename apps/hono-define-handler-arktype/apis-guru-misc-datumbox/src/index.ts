import { Hono } from 'hono'
import { _10Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _10Handler)

export default app
