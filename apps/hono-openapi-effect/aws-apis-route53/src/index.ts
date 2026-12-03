import { Hono } from 'hono'
import { _20130401Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', _20130401Handler)

export default app
