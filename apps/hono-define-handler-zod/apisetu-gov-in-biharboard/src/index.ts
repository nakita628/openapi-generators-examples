import { Hono } from 'hono'
import { sscerHandler, svcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', sscerHandler).route('/', svcerHandler)

export default app
