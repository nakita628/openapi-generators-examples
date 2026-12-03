import { Hono } from 'hono'
import { visitorIdentificationHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', visitorIdentificationHandler)

export default app
