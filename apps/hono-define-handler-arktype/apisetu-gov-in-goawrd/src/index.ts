import { Hono } from 'hono'
import { ercerHandler, pfdawHandler, tpcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', ercerHandler).route('/', pfdawHandler).route('/', tpcerHandler)

export default app
