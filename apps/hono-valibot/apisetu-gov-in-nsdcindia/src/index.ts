import { Hono } from 'hono'
import { escerHandler, skcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', escerHandler).route('/', skcerHandler)

export default app
