import { Hono } from 'hono'
import { v1Handler, webmastersHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', v1Handler).route('/', webmastersHandler)

export default app
