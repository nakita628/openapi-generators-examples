import { Hono } from 'hono'
import { addressHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', addressHandler)

export default app
