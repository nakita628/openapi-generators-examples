import { Hono } from 'hono'
import { classifierHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', classifierHandler)

export default app
