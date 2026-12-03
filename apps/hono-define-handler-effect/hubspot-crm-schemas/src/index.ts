import { Hono } from 'hono'
import { crmObjectSchemasHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', crmObjectSchemasHandler)

export default app
