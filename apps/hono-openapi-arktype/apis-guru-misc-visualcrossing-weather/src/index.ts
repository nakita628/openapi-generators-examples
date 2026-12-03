import { Hono } from 'hono'
import { visualCrossingWebServicesHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', visualCrossingWebServicesHandler)

export default app
