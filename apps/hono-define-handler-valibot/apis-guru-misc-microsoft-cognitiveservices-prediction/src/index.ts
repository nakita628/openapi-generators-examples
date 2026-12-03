import { Hono } from 'hono'
import { projectIdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', projectIdHandler)

export default app
