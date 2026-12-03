import { Hono } from 'hono'
import { gifsHandler, stickersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', gifsHandler).route('/', stickersHandler)

export default app
