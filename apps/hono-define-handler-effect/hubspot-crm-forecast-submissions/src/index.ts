import { Hono } from 'hono'
import { forecastSubmissionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', forecastSubmissionsHandler)

export default app
