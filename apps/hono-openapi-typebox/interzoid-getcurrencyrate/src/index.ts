import { Hono } from 'hono'
import { getcurrencyrateHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getcurrencyrateHandler)

export default app
