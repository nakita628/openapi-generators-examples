import { Hono } from 'hono'
import { querierV1QuerierServiceHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', querierV1QuerierServiceHandler)

export default app
