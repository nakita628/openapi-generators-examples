import { Hono } from 'hono'
import { dnsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', dnsHandler)

export default app
