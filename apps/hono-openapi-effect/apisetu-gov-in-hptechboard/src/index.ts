import { Hono } from 'hono'
import { dipcrHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dipcrHandler)

export default app
