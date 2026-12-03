import { Hono } from 'hono'
import { phcerHandler, rpcerHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', phcerHandler).route('/', rpcerHandler)

export default app
