import { Hono } from 'hono'
import { organizationsHandler, v1Handler } from './handlers'

const app = new Hono()

export const api = app.route('/', organizationsHandler).route('/', v1Handler)

export default app
