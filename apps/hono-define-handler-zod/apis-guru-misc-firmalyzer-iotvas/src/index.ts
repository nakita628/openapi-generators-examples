import { Hono } from 'hono'
import { deviceHandler, firmwareHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', deviceHandler).route('/', firmwareHandler)

export default app
