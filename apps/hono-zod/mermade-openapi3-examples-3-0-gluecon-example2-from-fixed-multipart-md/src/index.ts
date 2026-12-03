import { Hono } from 'hono'
import { submitHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', submitHandler)

export default app
