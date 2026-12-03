import { Hono } from 'hono'
import { v05Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v05Handler)

export default app
