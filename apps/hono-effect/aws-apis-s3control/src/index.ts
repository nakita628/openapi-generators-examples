import { Hono } from 'hono'
import { v20180820Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v20180820Handler)

export default app
