import { Hono } from 'hono'
import { authHandler, storeHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', authHandler).route('/', storeHandler)

export default app
