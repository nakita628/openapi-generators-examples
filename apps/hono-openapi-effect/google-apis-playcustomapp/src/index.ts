import { Hono } from 'hono'
import { playcustomappHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', playcustomappHandler)

export default app
