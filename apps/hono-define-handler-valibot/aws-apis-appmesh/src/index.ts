import { Hono } from 'hono'
import { v20190125Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', v20190125Handler)

export default app
