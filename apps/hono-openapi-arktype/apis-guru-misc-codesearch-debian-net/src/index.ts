import { Hono } from 'hono'
import { searchHandler, searchperpackageHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', searchHandler).route('/', searchperpackageHandler)

export default app
