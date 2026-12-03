import { Hono } from 'hono'
import { getcitystandardHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getcitystandardHandler)

export default app
