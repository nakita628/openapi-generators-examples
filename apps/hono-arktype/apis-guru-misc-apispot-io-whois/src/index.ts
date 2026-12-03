import { Hono } from 'hono'
import { batchHandler, dbHandler, domainsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', batchHandler).route('/', dbHandler).route('/', domainsHandler)

export default app
