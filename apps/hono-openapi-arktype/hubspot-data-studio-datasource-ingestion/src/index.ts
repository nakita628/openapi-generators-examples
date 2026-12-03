import { Hono } from 'hono'
import { dataStudioHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dataStudioHandler)

export default app
