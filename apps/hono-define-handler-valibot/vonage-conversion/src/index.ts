import { Hono } from 'hono'
import { smsHandler, voiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', smsHandler).route('/', voiceHandler)

export default app
