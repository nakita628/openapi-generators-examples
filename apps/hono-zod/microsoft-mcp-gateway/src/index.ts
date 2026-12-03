import { Hono } from 'hono'
import { adaptersHandler, mcpHandler, toolsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', adaptersHandler).route('/', mcpHandler).route('/', toolsHandler)

export default app
