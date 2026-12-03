import { Hono } from 'hono'
import { countryHandler, marketplaceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', countryHandler).route('/', marketplaceHandler)

export default app
