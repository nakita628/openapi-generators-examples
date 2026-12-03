import { Hono } from 'hono'
import { userExtensionsHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', userExtensionsHandler)

export default app
