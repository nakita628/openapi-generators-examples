import { Hono } from 'hono'
import { requestSubjectErasureHandler } from './handlers'

const app = new Hono()

export const api = app.route('/', requestSubjectErasureHandler)

export default app
