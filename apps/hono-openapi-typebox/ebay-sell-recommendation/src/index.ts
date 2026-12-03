import { Hono } from 'hono'
import { findHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', findHandler)

export default app
