import { Hono } from 'hono'
import { apiHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', v1Handler)

export default app
