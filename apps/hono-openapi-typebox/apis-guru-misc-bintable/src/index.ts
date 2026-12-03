import { Hono } from 'hono'
import { balanceHandler, binHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', balanceHandler).route('/', binHandler)

export default app
