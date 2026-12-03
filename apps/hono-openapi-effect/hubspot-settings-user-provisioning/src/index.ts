import { Hono } from 'hono'
import { settingsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', settingsHandler)

export default app
