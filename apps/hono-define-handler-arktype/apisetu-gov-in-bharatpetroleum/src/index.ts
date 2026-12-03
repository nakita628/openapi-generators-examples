import { Hono } from 'hono'
import { lpgsvHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', lpgsvHandler)

export default app
