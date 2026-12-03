import { Hono } from 'hono'
import { moviesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', moviesHandler)

export default app
