import { Hono } from 'hono'
import { forecastSettingsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', forecastSettingsHandler)

export default app
