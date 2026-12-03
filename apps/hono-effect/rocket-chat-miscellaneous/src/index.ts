import { Hono } from 'hono'
import { apiHandler, avatarHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', apiHandler).route('/', avatarHandler)

export default app
