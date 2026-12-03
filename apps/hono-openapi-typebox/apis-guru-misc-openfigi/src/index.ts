import { Hono } from 'hono'
import { mappingHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', mappingHandler)

export default app
