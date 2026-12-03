import { Hono } from 'hono'
import { shoppingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', shoppingHandler)

export default app
