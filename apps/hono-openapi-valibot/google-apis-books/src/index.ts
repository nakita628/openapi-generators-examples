import { Hono } from 'hono'
import { booksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', booksHandler)

export default app
