import { Hono } from 'hono'
import { api2Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', api2Handler)

export default app
