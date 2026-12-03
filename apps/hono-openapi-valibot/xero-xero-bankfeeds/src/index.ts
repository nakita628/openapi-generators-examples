import { Hono } from 'hono'
import { feedConnectionsHandler, statementsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', feedConnectionsHandler).route('/', statementsHandler)

export default app
