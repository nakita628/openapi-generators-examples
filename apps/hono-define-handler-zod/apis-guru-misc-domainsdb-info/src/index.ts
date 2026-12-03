import { Hono } from 'hono'
import { domainsHandler, infoHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', domainsHandler).route('/', infoHandler)

export default app
