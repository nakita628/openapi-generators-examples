import { Hono } from 'hono'
import { apiHandler, hooksHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', hooksHandler)

export default app
