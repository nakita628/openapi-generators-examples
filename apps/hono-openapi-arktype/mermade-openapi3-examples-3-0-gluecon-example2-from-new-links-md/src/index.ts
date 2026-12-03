import { Hono } from 'hono'
import { employeesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', employeesHandler)

export default app
