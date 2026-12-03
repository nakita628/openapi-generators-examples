import { Hono } from 'hono'
import { hvcerHandler, svcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', hvcerHandler).route('/', svcerHandler)

export default app
