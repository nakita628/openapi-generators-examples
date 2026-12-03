import { Hono } from 'hono'
import { criticsHandler, reviewsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', criticsHandler).route('/', reviewsHandler)

export default app
