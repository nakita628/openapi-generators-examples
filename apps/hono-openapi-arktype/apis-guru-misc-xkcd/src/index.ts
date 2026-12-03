import { Hono } from 'hono'
import { comicIdHandler, info0JsonHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', info0JsonHandler).route('/', comicIdHandler)

export default app
