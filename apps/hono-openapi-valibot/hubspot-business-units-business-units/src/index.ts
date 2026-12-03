import { Hono } from 'hono'
import { businessUnitsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', businessUnitsHandler)

export default app
