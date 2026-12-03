import { Hono } from 'hono'
import { groupUniqueIdHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', groupUniqueIdHandler)

export default app
