import { Hono } from 'hono'
import { cari7Handler, parmaHandler, routeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', cari7Handler).route('/', parmaHandler).route('/', routeHandler)

export default app
