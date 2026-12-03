import { Hono } from 'hono'
import { hardwareHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hardwareHandler)

export default app
