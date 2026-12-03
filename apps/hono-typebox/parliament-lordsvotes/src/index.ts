import { Hono } from 'hono'
import { dataHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dataHandler)

export default app
