import { Hono } from 'hono'
import { getweatherHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getweatherHandler)

export default app
