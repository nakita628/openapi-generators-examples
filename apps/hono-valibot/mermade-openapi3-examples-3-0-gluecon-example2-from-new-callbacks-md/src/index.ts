import { Hono } from 'hono'
import { hooksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hooksHandler)

export default app
