import { Hono } from 'hono'
import { settingsV1RecordingRulesServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', settingsV1RecordingRulesServiceHandler)

export default app
