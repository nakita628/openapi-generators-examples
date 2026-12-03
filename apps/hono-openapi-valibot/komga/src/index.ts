import { Hono } from 'hono'
import { actuatorHandler, apiHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', actuatorHandler).route('/', apiHandler)

export default app
