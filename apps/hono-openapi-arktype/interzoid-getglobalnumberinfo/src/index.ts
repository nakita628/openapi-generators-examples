import { Hono } from 'hono'
import { getglobalnumberinfoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', getglobalnumberinfoHandler)

export default app
