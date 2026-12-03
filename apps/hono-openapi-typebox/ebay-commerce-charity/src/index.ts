import { Hono } from 'hono'
import { charityOrgHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', charityOrgHandler)

export default app
