import { Hono } from 'hono'
import { adminHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', adminHandler)

export default app
