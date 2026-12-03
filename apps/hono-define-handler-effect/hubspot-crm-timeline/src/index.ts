import { Hono } from 'hono'
import { integratorsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', integratorsHandler)

export default app
