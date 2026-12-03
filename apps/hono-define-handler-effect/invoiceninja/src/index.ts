import { Hono } from 'hono'
import { apiHandler, webcronHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', webcronHandler)

export default app
