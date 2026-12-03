import { Hono } from 'hono'
import { eventNotificationsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', eventNotificationsHandler)

export default app
