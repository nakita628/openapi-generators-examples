import { Hono } from 'hono'
import { communicationPreferencesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', communicationPreferencesHandler)

export default app
