import { Hono } from 'hono'
import { adminHandler, authHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', adminHandler).route('/', authHandler)

export default app
