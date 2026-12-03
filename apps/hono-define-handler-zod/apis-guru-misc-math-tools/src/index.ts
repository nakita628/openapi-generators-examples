import { Hono } from 'hono'
import { numbersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', numbersHandler)

export default app
