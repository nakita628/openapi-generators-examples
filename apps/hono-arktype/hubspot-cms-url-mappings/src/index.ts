import { Hono } from 'hono'
import { urlMappingsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', urlMappingsHandler)

export default app
