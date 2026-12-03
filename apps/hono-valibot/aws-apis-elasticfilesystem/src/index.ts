import { Hono } from 'hono'
import { _20150201Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20150201Handler)

export default app
