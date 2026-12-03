import { Hono } from 'hono'
import { mobilesdkHandler, statisticsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mobilesdkHandler).route('/', statisticsHandler)

export default app
