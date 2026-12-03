import { Hono } from 'hono'
import { pecerHandler, prfndHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', pecerHandler).route('/', prfndHandler)

export default app
