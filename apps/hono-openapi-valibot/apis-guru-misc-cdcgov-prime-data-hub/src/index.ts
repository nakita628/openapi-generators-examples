import { Hono } from 'hono'
import { reportsHandler, settingsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', reportsHandler).route('/', settingsHandler)

export default app
