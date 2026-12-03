import { Hono } from 'hono'
import { rsbycHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', rsbycHandler)

export default app
