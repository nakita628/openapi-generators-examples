import { Hono } from 'hono'
import { searchHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', searchHandler)

export default app
