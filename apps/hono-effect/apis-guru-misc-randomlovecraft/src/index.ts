import { Hono } from 'hono'
import { booksHandler, sentencesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', booksHandler).route('/', sentencesHandler)

export default app
