import { Hono } from 'hono'
import { settingsV1SettingsServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', settingsV1SettingsServiceHandler)

export default app
