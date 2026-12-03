import { Hono } from 'hono'
import { versionHandler, whatsappHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', whatsappHandler).route('/', versionHandler)

export default app
