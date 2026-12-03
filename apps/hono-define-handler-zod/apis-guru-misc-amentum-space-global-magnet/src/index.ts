import { Hono } from 'hono'
import { magneticFieldHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', magneticFieldHandler)

export default app
