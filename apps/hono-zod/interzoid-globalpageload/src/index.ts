import { Hono } from 'hono'
import { globalpageloadHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', globalpageloadHandler)

export default app
