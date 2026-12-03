import { Hono } from 'hono'
import { regressionHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', regressionHandler)

export default app
